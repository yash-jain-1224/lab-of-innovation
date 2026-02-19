import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Layout from './components/Layout/Layout';

import Home from './pages/Home';
import SchoolPrograms from './pages/Programs/SchoolPrograms';
import CollegePrograms from './pages/Programs/CollegePrograms';
import CorporateTraining from './pages/Programs/CorporateTraining';
import Products from './pages/Products/Products';
import ProductDetail from './pages/Products/ProductDetail';
import Cart from './pages/Products/Cart';
import Checkout from './pages/Products/Checkout';
import InnovationLab from './pages/InnovationLab';
import About from './pages/About';
import Contact from './pages/Contact';
import HandsOnLearning from './pages/Features/HandsOnLearning';
import ExpertInstructors from './pages/Features/ExpertInstructors';
import Certifications from './pages/Features/Certifications';
import OngoingSupport from './pages/Features/OngoingSupport';
import ScheduleConsultation from './pages/Features/ScheduleConsultation';

function App() {
  return (
    <AppProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            
            {/* Programs */}
            <Route path="/programs/school" element={<SchoolPrograms />} />
            <Route path="/programs/college" element={<CollegePrograms />} />
            <Route path="/programs/corporate" element={<CorporateTraining />} />
            
            {/* Products */}
            <Route path="/products" element={<Products />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            
            {/* Features */}
            <Route path="/features/hands-on-learning" element={<HandsOnLearning />} />
            <Route path="/features/expert-instructors" element={<ExpertInstructors />} />
            <Route path="/features/certifications" element={<Certifications />} />
            <Route path="/features/ongoing-support" element={<OngoingSupport />} />
            <Route path="/features/schedule-consultation" element={<ScheduleConsultation />} />
            
            {/* Other Pages */}
            <Route path="/innovation-lab" element={<InnovationLab />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </Layout>
      </Router>
    </AppProvider>
  );
}

export default App;
