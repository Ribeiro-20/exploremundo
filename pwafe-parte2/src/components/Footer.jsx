export default function Footer() {
  return (
    <footer className="bg-white dark:bg-gray-900 w-full">
      <div className="w-full max-w-screen-xl mx-auto p-4 md:py-8">
        <div className="sm:flex sm:items-center sm:justify-between">
          <a href="/" className="flex items-center mb-4 sm:mb-0 space-x-3 rtl:space-x-reverse">
            <img src="/logo.png" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = 'https://flowbite.com/docs/images/logo.svg'; }} className="h-8" alt="ExploreMundo logo"/>
            <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">ExploreMundo</span>
          </a>
          <ul className="flex flex-wrap items-center mb-6 text-sm font-medium text-gray-500 sm:mb-0 dark:text-gray-400">
            <li>
              <a href="/sobre" className="hover:underline me-4 md:me-6">Sobre</a>
            </li>
            <li>
              <a href="/destinos" className="hover:underline me-4 md:me-6">Destinos</a>
            </li>
            <li>
              <a href="/contatos" className="hover:underline me-4 md:me-6">Contactos</a>
            </li>
            <li>
              <a href="/privacidade" className="hover:underline">Privacidade</a>
            </li>
          </ul>
        </div>
        <hr className="my-6 border-gray-200 sm:mx-auto dark:border-gray-700 lg:my-8" />
        <span className="block text-sm text-gray-500 sm:text-center dark:text-gray-400">
          © {new Date().getFullYear()} <a href="/" className="hover:underline">ExploreMundo</a>. Todos os direitos reservados.
        </span>
      </div>
    </footer>
  );
}
