import Navbar from "./component/navbar";
import { AuthProvider } from "./context/AuthContext";

export default function ClientLayout({children}:{children:React.ReactNode}){
  return(
    <html>
      <body>
        <AuthProvider>
          <Navbar />
          <main>
            {children}
          </main>
        </AuthProvider>
      </body>
    </html>
  )
}