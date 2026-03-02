import './globals.css';
import MainHeader from "@/components/main-header/main-header";
export const metadata = { //instead of head section we use metadata
  title: 'NextLevel Food',
  description: 'Delicious meals, shared by a food-loving community.',
};

export default function RootLayout({ children }) { //layout inside it displays the original page
  return (
    <html lang="en">
      <body>
        <MainHeader />
        {children}
      </body>
    </html>
  );
}
