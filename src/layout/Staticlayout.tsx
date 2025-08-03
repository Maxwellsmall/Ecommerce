// import Header from '../static/Header'
import Footer from "../static/Footer"
import { Outlet } from 'react-router-dom'

const StaticLayout = () => {
  
  return (
    <>
      {/* <Header cartCount={0} />  */}
      <Outlet />
      <Footer />
    </>
  )
}

export default StaticLayout;
