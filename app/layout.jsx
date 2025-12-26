import "./globals.css";
import { ThemeProvider } from "../lib/ThemeContext.jsx";

export const metadata = {
  title: "StackPay",
  description: "Decentralized payroll on Stacks",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}