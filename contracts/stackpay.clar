;; StackPay — Decentralized Payroll & Salary Streaming
;; A robust smart contract for managing salary streams on Stacks

(define-map streams
  { id: uint }
  {
    employer: principal,
    employee: principal,
    rate-per-block: uint,
    last-withdraw-block: uint,
    balance: uint,
    active: bool,
    created-at: uint,
    total-withdrawn: uint
  }
)

;; Track employer's total employees
(define-map employer-employees
  { employer: principal }
  { count: uint }
)

;; Track employee's active streams
(define-map employee-streams
  { employee: principal }
  { stream-ids: (list 1000 uint) }
)

(define-data-var stream-id-counter uint u0)
(define-data-var contract-balance uint u0)
(define-data-var total-processed-streams uint u0)

;; Events/Error codes
;; u1: Unauthorized access
;; u2: Stream not found
;; u3: Stream inactive
;; u4: Insufficient balance
;; u5: Invalid parameters

;; Create a new salary stream
(define-public (create-stream (employee principal) (rate-per-block uint) (fund uint))
  (let ((id (+ (var-get stream-id-counter) u1)))
    ;; Validate inputs
    (asserts! (> fund u0) (err u5))
    (asserts! (> rate-per-block u0) (err u5))
    (asserts! (not (is-eq tx-sender employee)) (err u5))
    
    ;; Transfer STX from employer to contract
    (try! (stx-transfer? fund tx-sender (as-contract tx-sender)))
    
    ;; Store stream data
    (map-set streams
      { id: id }
      {
        employer: tx-sender,
        employee: employee,
        rate-per-block: rate-per-block,
        last-withdraw-block: block-height,
        balance: fund,
        active: true,
        created-at: block-height,
        total-withdrawn: u0
      }
    )
    
    ;; Update employer employee count
    (let ((emp-count (map-get? employer-employees { employer: tx-sender })))
      (map-set employer-employees
        { employer: tx-sender }
        { count: (+ (default-to u0 (get count emp-count)) u1) }
      )
    )
    
    ;; Update contract balance
    (var-set contract-balance (+ (var-get contract-balance) fund))
    
    ;; Increment stream ID counter
    (var-set stream-id-counter id)
    (ok id)
  )
)

;; Withdraw accrued salary for a stream
(define-public (withdraw (id uint))
  (let ((s (map-get? streams { id: id })))
    (match s stream
      (begin
        (asserts! (get active stream) (err u3))
        (asserts! (is-eq tx-sender (get employee stream)) (err u1))
        
        (let (
          (blocks (- block-height (get last-withdraw-block stream)))
          (amount (* blocks (get rate-per-block stream)))
          (payable (min amount (get balance stream)))
        )
          ;; Ensure there's something to withdraw
          (asserts! (> payable u0) (err u4))
          
          ;; Transfer accrued STX to employee
          (try! (stx-transfer? payable (as-contract tx-sender) tx-sender))
          
          ;; Update stream
          (map-set streams
            { id: id }
            (merge stream {
              last-withdraw-block: block-height,
              balance: (- (get balance stream) payable),
              total-withdrawn: (+ (get total-withdrawn stream) payable)
            })
          )
          
          ;; Update contract balance
          (var-set contract-balance (- (var-get contract-balance) payable))
          
          (ok payable)
        )
      )
      (err u2)
    )
  )
)

;; Cancel a stream (optional for employer)
(define-public (cancel-stream (id uint))
  (let ((s (map-get? streams { id: id })))
    (match s stream
      (begin
        (asserts! (is-eq tx-sender (get employer stream)) (err u1))
        (asserts! (get active stream) (err u3))
        
        ;; Refund remaining balance to employer
        (try! (stx-transfer? (get balance stream) (as-contract tx-sender) (get employer stream)))
        
        ;; Mark stream inactive
        (map-set streams
          { id: id }
          (merge stream { balance: u0, active: false })
        )
        
        ;; Update contract balance
        (var-set contract-balance (- (var-get contract-balance) (get balance stream)))
        (var-set total-processed-streams (+ (var-get total-processed-streams) u1))
        
        (ok true)
      )
      (err u2)
    )
  )
)

;; Update stream rate (employer only)
(define-public (update-stream-rate (id uint) (new-rate uint))
  (let ((s (map-get? streams { id: id })))
    (match s stream
      (begin
        (asserts! (is-eq tx-sender (get employer stream)) (err u1))
        (asserts! (get active stream) (err u3))
        (asserts! (> new-rate u0) (err u5))
        
        (map-set streams
          { id: id }
          (merge stream { rate-per-block: new-rate })
        )
        (ok true)
      )
      (err u2)
    )
  )
)

;; Pause and resume stream
(define-public (pause-stream (id uint))
  (let ((s (map-get? streams { id: id })))
    (match s stream
      (begin
        (asserts! (is-eq tx-sender (get employer stream)) (err u1))
        (asserts! (get active stream) (err u3))
        
        (map-set streams
          { id: id }
          (merge stream { active: false })
        )
        (ok true)
      )
      (err u2)
    )
  )
)

(define-public (resume-stream (id uint))
  (let ((s (map-get? streams { id: id })))
    (match s stream
      (begin
        (asserts! (is-eq tx-sender (get employer stream)) (err u1))
        (asserts! (not (get active stream)) (err u3))
        
        (map-set streams
          { id: id }
          (merge stream { active: true, last-withdraw-block: block-height })
        )
        (ok true)
      )
      (err u2)
    )
  )
)

;; Add funds to existing stream
(define-public (top-up-stream (id uint) (amount uint))
  (let ((s (map-get? streams { id: id })))
    (match s stream
      (begin
        (asserts! (is-eq tx-sender (get employer stream)) (err u1))
        (asserts! (> amount u0) (err u5))
        
        ;; Transfer STX from employer to contract
        (try! (stx-transfer? amount tx-sender (as-contract tx-sender)))
        
        ;; Update stream
        (map-set streams
          { id: id }
          (merge stream { balance: (+ (get balance stream) amount) })
        )
        
        ;; Update contract balance
        (var-set contract-balance (+ (var-get contract-balance) amount))
        
        (ok true)
      )
      (err u2)
    )
  )
)

;; Read-only function to get stream details
(define-read-only (get-stream (id uint))
  (map-get? streams { id: id })
)

;; Get accrued amount for a stream (not yet withdrawn)
(define-read-only (get-accrued-amount (id uint))
  (let ((s (map-get? streams { id: id })))
    (match s stream
      (let (
        (blocks (- block-height (get last-withdraw-block stream)))
        (amount (* blocks (get rate-per-block stream)))
      )
        (ok (min amount (get balance stream)))
      )
      (err u2)
    )
  )
)

;; Get all streams for an employee
(define-read-only (get-employee-streams (employee principal))
  (let ((ids (list)))
    (let loop ((i u1) (result ids))
      (if (> i (var-get stream-id-counter))
          result
          (let ((s (map-get? streams { id: i })))
            (if (and s (is-eq (get employee s) employee))
                (loop (+ i u1) (append result (list i)))
                (loop (+ i u1) result)
            )
          )
      )
    )
  )
)

;; Get all streams for an employer
(define-read-only (get-employer-streams (employer principal))
  (let ((ids (list)))
    (let loop ((i u1) (result ids))
      (if (> i (var-get stream-id-counter))
          result
          (let ((s (map-get? streams { id: i })))
            (if (and s (is-eq (get employer s) employer))
                (loop (+ i u1) (append result (list i)))
                (loop (+ i u1) result)
            )
          )
      )
    )
  )
)

;; Get contract statistics
(define-read-only (get-contract-stats)
  (ok {
    total-streams: (var-get stream-id-counter),
    contract-balance: (var-get contract-balance),
    total-processed: (var-get total-processed-streams)
  })
)