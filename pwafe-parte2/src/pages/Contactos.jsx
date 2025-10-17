import React, { useState } from 'react'

export default function Contactos() {
  const initialForm = {
    nome: '',
    email: '',
    assunto: ''
  }

  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)

  // Validação de email usando regex
  const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  }

  const validate = () => {
    const newErrors = {}

    // Validar nome
    if (!form.nome.trim()) {
      newErrors.nome = 'Nome é obrigatório'
    }

    // Validar email
    if (!form.email.trim()) {
      newErrors.email = 'Email é obrigatório'
    } else if (!isValidEmail(form.email)) {
      newErrors.email = 'Email inválido'
    }

    // Validar assunto
    if (!form.assunto.trim()) {
      newErrors.assunto = 'Assunto é obrigatório'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({
      ...prev,
      [name]: value
    }))
    // Limpar erro do campo quando usuário começa a digitar
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (validate()) {
      // Mostrar estado de loading
      setStatus({ type: 'loading', message: 'Enviando...' })

      // Simular envio (setTimeout simula uma chamada API)
      setTimeout(() => {
        setStatus({ type: 'success', message: 'Mensagem enviada com sucesso!' })
        setForm(initialForm) // Limpar formulário
        setErrors({})
      }, 1500)
    }
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 max-w-xl">
        <h1 className="text-4xl font-bold mb-2 text-center">Contacte-nos</h1>
        <p className="text-gray-600 mb-8 text-center">Estamos aqui para ajudar com suas dúvidas sobre viagens</p>

        <form onSubmit={handleSubmit} className="bg-white shadow-md rounded-lg p-6 space-y-6">
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="nome">
              Nome *
            </label>
            <input
              type="text"
              id="nome"
              name="nome"
              value={form.nome}
              onChange={handleChange}
              className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 
                ${errors.nome ? 'border-red-500' : 'border-gray-300'}`}
              placeholder="Seu nome completo"
            />
            {errors.nome && <p className="text-red-500 text-xs mt-1">{errors.nome}</p>}
          </div>

          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
              Email *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 
                ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
              placeholder="seu.email@exemplo.com"
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>

          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="assunto">
              Assunto *
            </label>
            <input
              type="text"
              id="assunto"
              name="assunto"
              value={form.assunto}
              onChange={handleChange}
              className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 
                ${errors.assunto ? 'border-red-500' : 'border-gray-300'}`}
              placeholder="Assunto da mensagem"
            />
            {errors.assunto && <p className="text-red-500 text-xs mt-1">{errors.assunto}</p>}
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg
                        hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2
                        focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50"
              disabled={status?.type === 'loading'}
            >
              {status?.type === 'loading' ? 'Enviando...' : 'Enviar mensagem'}
            </button>
          </div>

          {status && (
            <div className={`p-4 rounded-lg ${
              status.type === 'success' ? 'bg-green-100 text-green-700' : 
              status.type === 'loading' ? 'bg-blue-100 text-blue-700' : 
              'bg-red-100 text-red-700'
            }`}>
              {status.message}
            </div>
          )}
        </form>
      </div>
    </section>
  )
}