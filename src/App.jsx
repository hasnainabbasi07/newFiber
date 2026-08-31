import TopBar from "./components/layout/TopBar.jsx"
import Header from "./components/layout/Header.jsx"
import Footer from "./components/layout/Footer.jsx"
import FloatingCta from "./components/layout/FloatingCta.jsx"
import AppRoutes from "./routes/AppRoutes.jsx"
import ScrollToHash from "./routes/ScrollToHash.jsx"

export default function App() {
  return (
    <>
      <ScrollToHash />
      <TopBar />
      <Header />
      <main>
        <AppRoutes />
      </main>
      <Footer />
      <FloatingCta />
    </>
  )
}
