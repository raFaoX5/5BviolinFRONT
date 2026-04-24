export default function Cadastro() {
  return (
    <div className="flex items-start justify-center h-screen pt-24 bg-gradient-to-br from-blue-100 to-blue-300">
      <div className="flex flex-col gap-4 p-6 w-80 bg-white/90 backdrop-blur-sm border border-gray-200 rounded-2xl shadow-lg">
        
        <h1 className="text-xl font-semibold text-center text-gray-800">
          Faça seu Cadastro
        </h1>

        <input
          type="text"
          placeholder="Digite seu e-mail"
          className="border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />

        <input
          type="password"
          placeholder="Digite sua senha"
          className="border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />

        <button className="bg-blue-600 text-white p-2 rounded-lg font-medium hover:bg-blue-700 active:scale-95 transition">
          Enviar
        </button>

      </div>
    </div>
  );
}