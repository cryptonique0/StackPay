// Analytics tracking for StackPay

class Analytics {
  constructor() {
    this.events = [];
  }

  track(eventName, properties = {}) {
    const event = {
      name: eventName,
      properties,
      timestamp: new Date().toISOString(),
      url: typeof window !== 'undefined' ? window.location.href : '',
    };

    this.events.push(event);
    
    // In production, send to analytics service
    if (process.env.NODE_ENV === 'production') {
      this.sendToAnalytics(event);
    } else {
      console.log('📊 Analytics Event:', event);
    }
  }

  sendToAnalytics(event) {
    // Implement your analytics service integration here
    // For example: Google Analytics, Mixpanel, etc.
  }

  // User events
  trackWalletConnected(address) {
    this.track('wallet_connected', { address });
  }

  trackWalletDisconnected() {
    this.track('wallet_disconnected');
  }

  // Stream events
  trackStreamCreated(streamId, amount, rate) {
    this.track('stream_created', { streamId, amount, rate });
  }

  trackStreamWithdrawal(streamId, amount) {
    this.track('stream_withdrawal', { streamId, amount });
  }

  trackStreamPaused(streamId) {
    this.track('stream_paused', { streamId });
  }

  trackStreamResumed(streamId) {
    this.track('stream_resumed', { streamId });
  }

  trackStreamCancelled(streamId) {
    this.track('stream_cancelled', { streamId });
  }

  // Page events
  trackPageView(page) {
    this.track('page_view', { page });
  }

  // Error events
  trackError(error, context) {
    this.track('error', { error: error.message, context });
  }

  // Transaction events
  trackTransaction(txId, type, status) {
    this.track('transaction', { txId, type, status });
  }
}

export const analytics = new Analytics();
