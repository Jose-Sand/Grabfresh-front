import configureFakeBackend from './common/api/fake-backend';
import { AuthProvider, ThemeProvider } from './common/context';
import AllRoutes from './routes/Routes';
import { Bounce, ToastContainer } from 'react-toastify';

import './assets/scss/app.scss'
import './assets/scss/icons.scss'
import 'react-toastify/dist/ReactToastify.css';

configureFakeBackend()

function App() {
	return (
		<ThemeProvider>
			<AuthProvider>
				<AllRoutes />
				<ToastContainer
					autoClose={5000}
					hideProgressBar={false}
					position='top-right'
					newestOnTop={false}
					closeOnClick
					pauseOnFocusLoss
					draggable
					pauseOnHover
					theme='dark'
					transition={Bounce}
				/>
			</AuthProvider>
		</ThemeProvider>
	)
}

export default App
