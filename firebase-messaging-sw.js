// Recibe los avisos de la app de bodega con la app cerrada (Firebase Cloud Messaging).
// Los datos de Firebase son públicos por diseño; deben ser los mismos que en index.html.
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
firebase.initializeApp({apiKey: 'AIzaSyDU4EdRSADsWGuG7oKCX95fmbMUWLuLd-k', authDomain: 'app-bodega-masprot.firebaseapp.com', projectId: 'app-bodega-masprot', storageBucket: 'app-bodega-masprot.firebasestorage.app', messagingSenderId: '27356484094', appId: '1:27356484094:web:96243bac1b46df32e430af'});
firebase.messaging();   // muestra solo el aviso (título, texto, ícono) y abre la app en la OT al tocarlo
