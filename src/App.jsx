import imagem from './assets/images/Imagem.png';

function App() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-black via-blue-900 to-black flex items-center justify-center p-4">
            <div className="bg-gradient-to-br from-black to-blue-900 rounded-xl shadow-lg w-full max-w-5xl p-8">
                <div className="flex flex-col md:flex-row gap-10 items-center">

                    {/* Coluna da esquerda - texto e formulário */}
                    <div className="flex-1 text-white space-y-6">
                        <h1 className="text-3xl font-bold">Inscreva-se agora!</h1>
                        <p className="text-justify leading-relaxed">
                            Preencha o formulário abaixo para se inscrever e comece a receber nossas atualizações diretamente em sua caixa de entrada.
                        </p>

                        <ul className="space-y-2">
                            <li className="flex items-start gap-2">
                                <span className="text-green-400">✔</span> Guias e Tutoriais: ipsum lorem
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-green-400">✔</span> Notícias e Tendências: ipsum lorem
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-green-400">✔</span> Ofertas e Promoções: ipsum lorem
                            </li>
                        </ul>

                        <form className="space-y-4">
                            <input
                                type="email"
                                placeholder="Digite seu e-mail"
                                className="w-full p-3 rounded-md bg-gray-800 text-white placeholder-gray-400"
                            />
                            <button
                                type="submit"
                                className="w-full p-3 rounded-md bg-blue-700 hover:bg-blue-800 text-white font-semibold"
                            >
                                Inscrever-se
                            </button>
                        </form>
                    </div>

                    {/* Coluna da direita - imagem */}
                    <div className="flex-1 flex justify-center items-center">
                        <img
                            src={imagem}
                            alt="Newsletter visual"
                            className="max-w-full h-auto rounded-lg shadow-md"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default App;
