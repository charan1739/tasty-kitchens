import Home from './components/Home'
import { BrowserRouter, Routes , Route} from 'react-router'
import Login from './components/Login'
import RestaurentDetails from './components/RestaurentDetails'
import './App.css'
import Cart from './components/Cart'
import NotFound from './components/NotFound'
import ProtectedRoute from './components/ProtectedRoute'
import PaymentSuccess from './components/PaymentSuccess'

const App = () => (
<BrowserRouter>
      <Routes>
        <Route path='/login' element={<Login />} />
        <Route path='/' element={<ProtectedRoute><Home/></ProtectedRoute>} />
        <Route path='/popular-restaurants/:id' element={<ProtectedRoute><RestaurentDetails/></ProtectedRoute>} />
        <Route path='/cart' element={<ProtectedRoute><Cart/></ProtectedRoute>} />
        <Route path='*' element={<NotFound/>} />
        <Route path='/payment-success' element={<ProtectedRoute><PaymentSuccess/></ProtectedRoute>} />
      </Routes>
</BrowserRouter>
)

export default App
