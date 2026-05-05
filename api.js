/**
 * MediCare — Frontend API Client
 * Include in every HTML page: <script src="/api.js"></script>
 */

const API = (() => {
  const BASE = '/api';

  const getToken  = ()  => localStorage.getItem('mc_token');
  const setToken  = (t) => localStorage.setItem('mc_token', t);
  const clearAuth = ()  => {
    localStorage.removeItem('mc_token');
    localStorage.removeItem('mc_patient');
    localStorage.removeItem('mc_admin');
  };

  async function req(method, endpoint, body = null, useToken = true) {
    const headers = { 'Content-Type': 'application/json' };
    if (useToken && getToken()) headers['Authorization'] = 'Bearer ' + getToken();
    const options = { method, headers };
    if (body) options.body = JSON.stringify(body);
    const response = await fetch(BASE + endpoint, options);
    const data     = await response.json();
    if (!response.ok) throw new Error(data.error || 'Something went wrong');
    return data;
  }

  const auth = {
    async register(name, age, gender, phone, email, password) {
      const data = await req('POST', '/auth/register', { name, age, gender, phone, email, password }, false);
      setToken(data.token);
      localStorage.setItem('mc_patient', JSON.stringify(data.patient));
      return data;
    },
    async login(phone, password) {
      const data = await req('POST', '/auth/login', { phone, password }, false);
      setToken(data.token);
      localStorage.setItem('mc_patient', JSON.stringify(data.patient));
      return data;
    },
    async adminLogin(username, password) {
      const data = await req('POST', '/auth/admin/login', { username, password }, false);
      setToken(data.token);
      localStorage.setItem('mc_admin', JSON.stringify({ username: data.username }));
      return data;
    },
    changePassword: (username, oldPassword, newPassword) =>
      req('POST', '/auth/admin/change-password', { username, oldPassword, newPassword }),
    logout()      { clearAuth(); window.location.href = '/login.html'; },
    adminLogout() { clearAuth(); window.location.href = '/admin.html'; },
    getPatient()  { try { return JSON.parse(localStorage.getItem('mc_patient')); } catch { return null; } },
    getAdmin()    { try { return JSON.parse(localStorage.getItem('mc_admin'));   } catch { return null; } },
    isLoggedIn()      { return !!getToken() && !!auth.getPatient(); },
    isAdminLoggedIn() { return !!getToken() && !!auth.getAdmin();   },
  };

  const appointments = {
    book:               (data)              => req('POST',   '/appointments/book', data),
    myAppointments:     ()                  => req('GET',    '/appointments/my'),
    cancel:             (bookingId)         => req('PATCH',  `/appointments/${bookingId}/cancel`, {}),
    checkStatus:        (bookingId)         => req('GET',    `/status/${bookingId}`, null, false),
    checkByPhone:       (phone)             => req('GET',    `/status/phone/${phone}`, null, false),
    getAll:             ()                  => req('GET',    '/appointments/all'),
    updateStatus:       (bookingId, status) => req('PATCH',  `/appointments/${bookingId}/status`, { status }),
    deleteAppointment:  (bookingId)         => req('DELETE', `/appointments/${bookingId}`),
  };

  const doctors = {
    getAll:       ()     => req('GET',   '/doctors',                                 null, false),
    getAvailable: ()     => req('GET',   '/doctors/available',                       null, false),
    toggle:       (name) => req('PATCH', `/doctors/${encodeURIComponent(name)}/toggle`, {}),
    add:          (data) => req('POST',  '/doctors', data),
  };

  const feedback = {
    submit:    (data) => req('POST',   '/feedback', data),
    getPublic: ()     => req('GET',    '/feedback/public', null, false),
    getAll:    ()     => req('GET',    '/feedback'),
    delete:    (id)   => req('DELETE', `/feedback/${id}`),
  };

  const messages = {
    send:   (data) => req('POST',   '/messages', data, false),
    getAll: ()     => req('GET',    '/messages'),
    delete: (id)   => req('DELETE', `/messages/${id}`),
  };

  const admin = {
    dashboard:     ()   => req('GET',    '/admin/dashboard'),
    getPatients:   ()   => req('GET',    '/admin/patients'),
    deletePatient: (id) => req('DELETE', `/admin/patients/${id}`),
    getLogs:       ()   => req('GET',    '/admin/logs'),
  };

  return { auth, appointments, doctors, feedback, messages, admin };
})();

function requirePatientLogin() {
  if (!API.auth.isLoggedIn()) { window.location.href = '/login.html'; return false; }
  return true;
}
function requireAdminLogin() {
  if (!API.auth.isAdminLoggedIn()) { window.location.href = '/admin.html'; return false; }
  return true;
}
