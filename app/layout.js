import { title } from "motion/react-client";

export const metadata = {
  title: "Santosh Shrestha | Full-Stack Developer",
  description:
    "The personal portfolio of Santosh Shrestha, a Full-Stack Developer and aspiring Software Engineer."
};

export default function RootLayout({ children }){
  return(
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}