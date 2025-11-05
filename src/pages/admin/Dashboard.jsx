import useAuthStore from '../../store/authStore';
function Dashboard() {
    const { token } = useAuthStore();
    return (
        token &&
        <div className="min-h-screen bg-gray-900 flex items-center justify-center">
            <div className="bg-gray-800/60 border border-gray-700 rounded-xl p-8 text-center max-w-xl mx-4">
                <div className="flex items-center justify-center mb-4">
                    {/* Icono simple */}
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v4a1 1 0 001 1h3l2 2v-3h4l2 2v-3h3a1 1 0 001-1V7M5 7h14" />
                    </svg>
                </div>
                <h1 className="text-2xl font-bold text-white mb-2">Panel de Administración</h1>
                <p className="text-gray-300">Este dashboard está actualmente en construcción. Estamos trabajando en nuevas funcionalidades.</p>
                <div className="mt-6">
                    <button onClick={() => window.location.href = '/'} className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-md">Volver al sitio</button>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;