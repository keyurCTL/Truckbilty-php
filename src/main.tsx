import ReactDOM from 'react-dom/client'
import './index.css'
import { Fragment } from 'react'
import './translations/i18n';
import { ConnectionProvider } from './components/ui/main';
import { ToastContainer } from 'react-toastify';
import { Provider } from 'react-redux';
import store, { persistor } from './store/store';
import { PersistGate } from 'redux-persist/integration/react';
import RoutesProvider from './RoutesProvider';
import Routing from './Routing';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <Fragment>
    <ToastContainer hideProgressBar position='top-right' autoClose={2000} draggable />
    <Provider store={store}><PersistGate persistor={persistor}>
      <ConnectionProvider>
        <Routing />
      </ConnectionProvider>
    </PersistGate></Provider>
  </Fragment>,
)
