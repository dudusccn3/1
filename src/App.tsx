import React, { useState } from 'react';
import { Menu, X, Phone, Shield, Clock, Star, MessageCircle, CheckCircle, Smartphone, Zap, ArrowRight, MapPin, CreditCard, ChevronLeft, QrCode, Copy, CheckCircle2, Loader2 } from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isRecargaModalOpen, setIsRecargaModalOpen] = useState(false);
  const [recargaStep, setRecargaStep] = useState(1);
  const [selectedOperadora, setSelectedOperadora] = useState('');
  const [numeroTelefone, setNumeroTelefone] = useState('');
  const [valorRecarga, setValorRecarga] = useState('');
  const [customerData, setCustomerData] = useState({
    name: '',
    email: '',
    cpf: ''
  });
  const [paymentData, setPaymentData] = useState(null);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [qrCodeCopied, setQrCodeCopied] = useState(false);

  const operadoras = [
    { 
      nome: 'VIVO', 
      cor: 'bg-purple-600', 
      texto: 'text-white',
      logo: 'https://logoeps.com/wp-content/uploads/2013/03/vivo-vector-logo.png',
      corFundo: 'bg-purple-50'
    },
    { 
      nome: 'CLARO', 
      cor: 'bg-red-600', 
      texto: 'text-white',
      logo: 'https://logoeps.com/wp-content/uploads/2013/03/claro-vector-logo.png',
      corFundo: 'bg-red-50'
    },
    { 
      nome: 'TIM', 
      cor: 'bg-blue-600', 
      texto: 'text-white',
      logo: 'https://logoeps.com/wp-content/uploads/2013/03/tim-vector-logo.png',
      corFundo: 'bg-blue-50'
    },
    { 
      nome: 'OI', 
      cor: 'bg-orange-500', 
      texto: 'text-white',
      logo: 'https://logoeps.com/wp-content/uploads/2013/03/oi-vector-logo.png',
      corFundo: 'bg-orange-50'
    },
    { 
      nome: 'ALGAR', 
      cor: 'bg-green-600', 
      texto: 'text-white',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Algar_Telecom_logo.svg/1200px-Algar_Telecom_logo.svg.png',
      corFundo: 'bg-green-50'
    },
  ];

  const valoresRecarga = [
    { valor: '10', label: 'R$ 10,00' },
    { valor: '15', label: 'R$ 15,00' },
    { valor: '20', label: 'R$ 20,00' },
    { valor: '25', label: 'R$ 25,00' },
    { valor: '30', label: 'R$ 30,00' },
    { valor: '50', label: 'R$ 50,00' },
    { valor: '100', label: 'R$ 100,00' },
    { valor: 'outro', label: 'Outro valor' }
  ];

  const passos = [
    {
      numero: '1',
      titulo: 'Escolha sua operadora',
      descricao: 'Selecione entre todas as operadoras disponíveis no Brasil',
      icone: <Smartphone className="w-8 h-8 text-blue-600" />
    },
    {
      numero: '2',
      titulo: 'Informe seu número',
      descricao: 'Digite o número do celular que receberá a recarga',
      icone: <Phone className="w-8 h-8 text-blue-600" />
    },
    {
      numero: '3',
      titulo: 'Confirme a recarga',
      descricao: 'Finalize o pagamento de forma segura e instantânea',
      icone: <CheckCircle className="w-8 h-8 text-blue-600" />
    }
  ];

  const depoimentos = [
    {
      nome: 'Ana Silva',
      cidade: 'São Paulo, SP',
      avatar: 'AS',
      texto: 'Muito prático! Consegui fazer a recarga do meu celular em menos de 1 minuto. Super recomendo.',
      estrelas: 5
    },
    {
      nome: 'Carlos Santos',
      cidade: 'Rio de Janeiro, RJ', 
      avatar: 'CS',
      texto: 'Excelente serviço. A recarga cai na hora e o processo é muito simples e seguro.',
      estrelas: 5
    },
    {
      nome: 'Mariana Costa',
      cidade: 'Brasília, DF',
      avatar: 'MC',
      texto: 'Uso sempre que preciso. Nunca tive problemas e o atendimento é muito bom.',
      estrelas: 5
    }
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const openRecargaModal = () => {
    setIsRecargaModalOpen(true);
    setRecargaStep(1);
    setSelectedOperadora('');
    setNumeroTelefone('');
    setValorRecarga('');
    setCustomerData({ name: '', email: '', cpf: '' });
    setPaymentData(null);
    setIsProcessingPayment(false);
    setQrCodeCopied(false);
  };

  const closeRecargaModal = () => {
    setIsRecargaModalOpen(false);
    setRecargaStep(1);
    setSelectedOperadora('');
    setNumeroTelefone('');
    setValorRecarga('');
    setCustomerData({ name: '', email: '', cpf: '' });
    setPaymentData(null);
    setIsProcessingPayment(false);
    setQrCodeCopied(false);
  };

  const nextStep = () => {
    if (recargaStep < 4) {
      setRecargaStep(recargaStep + 1);
    }
  };

  const prevStep = () => {
    if (recargaStep > 1) {
      setRecargaStep(recargaStep - 1);
    }
  };

  const formatPhoneNumber = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length <= 11) {
      return numbers.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    }
    return value;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    setNumeroTelefone(formatted);
  };

  const formatCPF = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length <= 11) {
      return numbers.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
    }
    return value;
  };

  const handleCPFChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCPF(e.target.value);
    setCustomerData(prev => ({ ...prev, cpf: formatted }));
  };

  const isValidEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const isValidCPF = (cpf: string) => {
    const numbers = cpf.replace(/\D/g, '');
    return numbers.length === 11;
  };

  const canProceedStep1 = selectedOperadora !== '';
  const canProceedStep2 = numeroTelefone.replace(/\D/g, '').length === 11;
  const canProceedStep3 = valorRecarga !== '';
  const canProceedStep4 = customerData.name.trim() !== '' && 
                          isValidEmail(customerData.email) && 
                          isValidCPF(customerData.cpf);

  const processRecarga = async () => {
    setIsProcessingPayment(true);
    
    try {
      const amount = parseInt(valorRecarga) * 100; // Converter para centavos
      const phone = numeroTelefone.replace(/\D/g, '');
      const cpf = customerData.cpf.replace(/\D/g, '');
      
      const paymentPayload = {
        amount: amount,
        currency: "BRL",
        paymentMethod: "pix",
        pix: {
          expiresInDays: 1
        },
        items: [
          {
            title: `Recarga ${selectedOperadora} - ${numeroTelefone}`,
            unitPrice: amount,
            quantity: 1,
            tangible: false,
            externalRef: `recarga_${Date.now()}`
          }
        ],
        customer: {
          name: customerData.name,
          email: customerData.email,
          phone: phone,
          document: {
            type: "cpf",
            number: cpf
          }
        },
        installments: 1
      };

      const response = await fetch('https://api.blackcatpagamentos.com/v1/transactions', {
        method: 'POST',
        headers: {
          'accept': 'application/json',
          'authorization': 'Basic cGtfeWU5UTMtUV9taktjenptNkRZVHhlUFgwVUZjN3dOb2ZGdXJucnZZb3hIcGh2d0VnOnNrX2s0b1E2UkZDWGtHSDFfNXpZV2tTNXplQkduNVJIM25sUmwzTnJ6bDJDcUVsTWxaRQ==',
          'content-type': 'application/json'
        },
        body: JSON.stringify(paymentPayload)
      });

      if (!response.ok) {
        throw new Error('Erro ao processar pagamento');
      }

      const paymentResult = await response.json();
      setPaymentData(paymentResult);
      setRecargaStep(5); // Ir para tela de pagamento
      
    } catch (error) {
      console.error('Erro no pagamento:', error);
      alert('Erro ao processar pagamento. Tente novamente.');
    } finally {
      setIsProcessingPayment(false);
    }
  };

  const copyQRCode = async () => {
    if (paymentData?.pix?.qrcode) {
      try {
        await navigator.clipboard.writeText(paymentData.pix.qrcode);
        setQrCodeCopied(true);
        setTimeout(() => setQrCodeCopied(false), 2000);
      } catch (err) {
        console.error('Erro ao copiar:', err);
      }
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header Fixo */}
      <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md border-b border-gray-100 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl font-bold text-gray-900">
                Recarga Direta <span className="text-blue-600">BR</span>
              </div>
            </div>

            {/* Menu Desktop */}
            <nav className="hidden md:flex items-center space-x-8">
              <button 
                onClick={() => scrollToSection('inicio')}
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >
                Início
              </button>
              <button 
                onClick={() => scrollToSection('como-funciona')}
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >
                Como Funciona
              </button>
              <button 
                onClick={() => scrollToSection('operadoras')}
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >
                Operadoras
              </button>
              <button 
                onClick={() => scrollToSection('suporte')}
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
              >
                Suporte
              </button>
              <a 
                href="#"
                onClick={(e) => { e.preventDefault(); openRecargaModal(); }}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl font-semibold transition-all duration-200 hover:scale-105"
              >
                Recarga Agora
              </a>
            </nav>

            {/* Menu Mobile Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-600 hover:text-blue-600"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Menu Mobile */}
          {isMenuOpen && (
            <div className="md:hidden absolute top-16 left-0 right-0 bg-white border-b border-gray-100 shadow-lg">
              <nav className="px-4 py-6 space-y-4">
                <button 
                  onClick={() => scrollToSection('inicio')}
                  className="block w-full text-left text-gray-700 hover:text-blue-600 font-medium py-2"
                >
                  Início
                </button>
                <button 
                  onClick={() => scrollToSection('como-funciona')}
                  className="block w-full text-left text-gray-700 hover:text-blue-600 font-medium py-2"
                >
                  Como Funciona
                </button>
                <button 
                  onClick={() => scrollToSection('operadoras')}
                  className="block w-full text-left text-gray-700 hover:text-blue-600 font-medium py-2"
                >
                  Operadoras
                </button>
                <button 
                  onClick={() => scrollToSection('suporte')}
                  className="block w-full text-left text-gray-700 hover:text-blue-600 font-medium py-2"
                >
                  Suporte
                </button>
                <a 
                  href="#"
                  onClick={(e) => { e.preventDefault(); openRecargaModal(); }}
                  className="block bg-blue-600 hover:bg-blue-700 text-white text-center px-6 py-3 rounded-xl font-semibold transition-colors"
                >
                  Recarga Agora
                </a>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="inicio" className="pt-20 pb-20 bg-gradient-to-br from-blue-50 via-white to-purple-50 relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-100 rounded-full opacity-20"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-100 rounded-full opacity-20"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto relative z-10">
            <div className="mb-8">
              <span className="inline-flex items-center px-6 py-3 rounded-full text-sm font-semibold bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 mb-8 shadow-lg">
                <Shield className="w-4 h-4 mr-2" />
                100% Seguro e Confiável
              </span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 mb-8 leading-tight">
              📲 Recarga em segundos. <br />
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Sem burocracia.</span> <br />
              Sem fila.
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
              A forma mais rápida e segura de fazer recarga para todas as operadoras do Brasil. 
              Simples, rápido e confiável.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
              <a 
                href="#"
                onClick={(e) => { e.preventDefault(); openRecargaModal(); }}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-12 py-6 rounded-2xl font-bold text-2xl transition-all duration-300 hover:scale-110 shadow-2xl hover:shadow-3xl flex items-center group animate-pulse hover:animate-none border-4 border-white"
              >
                🚀 FAZER RECARGA AGORA
                <ArrowRight className="ml-4 w-7 h-7 group-hover:translate-x-2 transition-transform" />
              </a>
              
              <button 
                onClick={() => scrollToSection('como-funciona')}
                className="text-gray-600 hover:text-blue-600 font-semibold flex items-center transition-all duration-200 hover:scale-105"
              >
                Como funciona
                <ArrowRight className="ml-2 w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-gray-600">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
                  <Clock className="w-5 h-5 text-green-600" />
                </div>
                Recarga instantânea
              </div>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
                  <Shield className="w-5 h-5 text-green-600" />
                </div>
                Pagamento seguro
              </div>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
                  <Phone className="w-5 h-5 text-green-600" />
                </div>
                Todas as operadoras
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seção Operadoras */}
      <section id="operadoras" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Compatível com todas as operadoras do Brasil
            </h2>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto">
              Faça recarga para qualquer operadora de forma rápida e segura
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 max-w-6xl mx-auto">
            {operadoras.map((operadora, index) => (
              <div 
                key={index}
                className={`group relative ${operadora.corFundo} rounded-3xl border-2 border-gray-100 p-8 text-center hover:border-blue-300 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer`}
              >
                <div className="w-20 h-20 bg-white rounded-2xl mx-auto mb-6 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow p-3">
                  <img 
                    src={operadora.logo} 
                    alt={`Logo ${operadora.nome}`}
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      // Fallback para texto se a imagem não carregar
                      e.currentTarget.style.display = 'none';
                      e.currentTarget.nextElementSibling.style.display = 'flex';
                    }}
                  />
                  <div className={`w-full h-full ${operadora.cor} rounded-xl hidden items-center justify-center font-bold text-xs ${operadora.texto}`}>
                    {operadora.nome}
                  </div>
                </div>
                <p className="font-bold text-gray-900 text-lg group-hover:text-blue-600 transition-colors">{operadora.nome}</p>
                <div className="absolute inset-0 bg-gradient-to-t from-blue-600/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Como Funciona */}
      <section id="como-funciona" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Como funciona
            </h2>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto">
              Em apenas 3 passos simples você faz sua recarga
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto">
            {passos.map((passo, index) => (
              <div key={index} className="text-center group relative">
                {/* Linha conectora */}
                {index < passos.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-full w-12 h-0.5 bg-gradient-to-r from-blue-300 to-blue-200 transform translate-x-0"></div>
                )}
                
                <div className="relative mb-8">
                  <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-purple-100 rounded-3xl mx-auto flex items-center justify-center mb-6 group-hover:from-blue-200 group-hover:to-purple-200 transition-all duration-300 shadow-lg group-hover:shadow-xl">
                    {passo.icone}
                  </div>
                  <div className="absolute -top-3 -right-3 w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full flex items-center justify-center font-bold text-lg shadow-lg">
                    {passo.numero}
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  {passo.titulo}
                </h3>
                <p className="text-lg text-gray-600 leading-relaxed">
                  {passo.descricao}
                </p>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <a 
              href="#"
              onClick={(e) => { e.preventDefault(); openRecargaModal(); }}
              className="inline-flex items-center bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-12 py-6 rounded-2xl font-bold text-2xl transition-all duration-300 hover:scale-110 shadow-2xl group animate-bounce hover:animate-none"
            >
              🚀 COMEÇAR AGORA
              <ArrowRight className="ml-4 w-7 h-7 group-hover:translate-x-2 transition-transform" />
            </a>
          </div>
        </div>
      </section>

      {/* Depoimentos */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              O que nossos clientes dizem
            </h2>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto">
              Milhares de pessoas confiam na Recarga Direta BR
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-10">
            {depoimentos.map((depoimento, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-3xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
                <div className="flex items-center mb-4">
                  <div className="w-14 h-14 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full flex items-center justify-center font-bold mr-4 text-lg shadow-lg">
                    {depoimento.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg">{depoimento.nome}</h4>
                    <p className="text-sm text-gray-600 flex items-center">
                      <MapPin className="w-3 h-3 mr-1" />
                      {depoimento.cidade}
                    </p>
                  </div>
                </div>
                
                <div className="flex mb-6">
                  {[...Array(depoimento.estrelas)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <p className="text-gray-700 leading-relaxed text-lg">
                  "{depoimento.texto}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-white/10 rounded-full"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white/5 rounded-full"></div>
        </div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 relative z-10">
            Pronto para fazer sua recarga?
          </h2>
          <p className="text-xl md:text-2xl text-blue-100 mb-10 relative z-10">
            Rápido, seguro e sem complicação
          </p>
          
          <a 
            href="#"
           onClick={(e) => { e.preventDefault(); openRecargaModal(); }}
            className="inline-flex items-center bg-white text-blue-600 hover:bg-gray-50 px-12 py-6 rounded-2xl font-bold text-2xl transition-all duration-300 hover:scale-110 shadow-2xl relative z-10 group animate-pulse hover:animate-none"
          >
            🚀 FAZER RECARGA AGORA
            <ArrowRight className="ml-4 w-7 h-7 group-hover:translate-x-2 transition-transform" />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer id="suporte" className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Logo e Descrição */}
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <div className="text-2xl font-bold">
                  Recarga Direta <span className="text-blue-400">BR</span>
                </div>
              </div>
              <p className="text-gray-400 leading-relaxed mb-6 max-w-md">
                A plataforma mais confiável para recarga de celular no Brasil. 
                Rápido, seguro e disponível 24 horas por dia.
              </p>
              
              <a 
                href="#"
                className="inline-flex items-center bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold transition-colors"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Suporte via WhatsApp
              </a>
            </div>
            
            {/* Links Úteis */}
            <div>
              <h3 className="text-lg font-semibold mb-6">Links Úteis</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Como Funciona</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Operadoras</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Central de Ajuda</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Status do Sistema</a></li>
              </ul>
            </div>
            
            {/* Legal */}
            <div>
              <h3 className="text-lg font-semibold mb-6">Legal</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Termos de Uso</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Política de Privacidade</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Política de Reembolso</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Contato</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 Recarga Direta BR. Todos os direitos reservados.
            </p>
            <p className="text-gray-400 text-sm mt-4 md:mt-0">
              CNPJ: 00.000.000/0001-00
            </p>
          </div>
        </div>
      </footer>

      {/* Botão Flutuante */}
      <div className="fixed bottom-6 right-6 z-40">
        <a 
          href="#"
          onClick={(e) => { e.preventDefault(); openRecargaModal(); }}
          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white p-5 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-125 flex items-center animate-bounce hover:animate-none border-4 border-white"
        >
          <Phone className="w-7 h-7" />
        </a>
      </div>

      {/* Modal de Recarga */}
      {isRecargaModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            {/* Header do Modal */}
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <div className="flex items-center space-x-3">
                {recargaStep > 1 && (
                  <button
                    onClick={prevStep}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5 text-gray-600" />
                  </button>
                )}
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Fazer Recarga</h2>
                  <p className="text-sm text-gray-500">
                    {recargaStep <= 4 ? `Etapa ${recargaStep} de 4` : 'Pagamento'}
                  </p>
                </div>
              </div>
              <button
                onClick={closeRecargaModal}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            {/* Progress Bar */}
            <div className="px-6 py-4">
              <div className="flex items-center space-x-2">
                {[1, 2, 3, 4].map((step) => (
                  <div key={step} className="flex items-center flex-1">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                      step <= recargaStep ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'
                    }`}>
                      {step}
                    </div>
                    {step < 4 && (
                      <div className={`flex-1 h-1 mx-2 rounded ${
                        step < recargaStep ? 'bg-blue-600' : 'bg-gray-200'
                      }`} />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Conteúdo do Modal */}
            <div className="p-6">
              {/* Etapa 1: Escolher Operadora */}
              {recargaStep === 1 && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Escolha sua operadora
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {operadoras.map((operadora, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedOperadora(operadora.nome)}
                        className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                          selectedOperadora === operadora.nome
                            ? 'border-blue-600 bg-blue-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className={`w-12 h-12 ${operadora.cor} rounded-lg mx-auto mb-2 flex items-center justify-center font-bold text-xs ${operadora.texto}`}>
                          {operadora.nome}
                        </div>
                        <p className="text-sm font-medium text-gray-800">{operadora.nome}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Etapa 2: Número do Telefone */}
              {recargaStep === 2 && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Informe o número do celular
                  </h3>
                  <div className="mb-4">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-md p-2 border">
                        <img 
                          src={operadoras.find(op => op.nome === selectedOperadora)?.logo} 
                          alt={`Logo ${selectedOperadora}`}
                          className="w-full h-full object-contain"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            e.currentTarget.nextElementSibling.style.display = 'flex';
                          }}
                        />
                        <div className={`w-full h-full ${operadoras.find(op => op.nome === selectedOperadora)?.cor} rounded-lg hidden items-center justify-center font-bold text-xs ${operadoras.find(op => op.nome === selectedOperadora)?.texto}`}>
                          {selectedOperadora}
                        </div>
                      </div>
                      <span className="font-medium text-gray-700">{selectedOperadora}</span>
                    </div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Número do celular
                    </label>
                    <input
                      type="tel"
                      value={numeroTelefone}
                      onChange={handlePhoneChange}
                      placeholder="(11) 99999-9999"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent text-lg"
                      maxLength={15}
                    />
                    <p className="text-xs text-gray-500 mt-2">
                      Digite apenas números. Formatação automática.
                    </p>
                  </div>
                </div>
              )}

              {/* Etapa 3: Valor da Recarga */}
              {recargaStep === 3 && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Escolha o valor da recarga
                  </h3>
                  <div className="mb-4">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-md p-2 border">
                        <img 
                          src={operadoras.find(op => op.nome === selectedOperadora)?.logo} 
                          alt={`Logo ${selectedOperadora}`}
                          className="w-full h-full object-contain"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            e.currentTarget.nextElementSibling.style.display = 'flex';
                          }}
                        />
                        <div className={`w-full h-full ${operadoras.find(op => op.nome === selectedOperadora)?.cor} rounded-lg hidden items-center justify-center font-bold text-xs ${operadoras.find(op => op.nome === selectedOperadora)?.texto}`}>
                          {selectedOperadora}
                        </div>
                      </div>
                      <div>
                        <span className="font-medium text-gray-700">{selectedOperadora}</span>
                        <p className="text-sm text-gray-500">{numeroTelefone}</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      {valoresRecarga.slice(0, -1).map((valor) => (
                        <button
                          key={valor.valor}
                          onClick={() => setValorRecarga(valor.valor)}
                          className={`p-3 rounded-xl border-2 transition-all duration-200 ${
                            valorRecarga === valor.valor
                              ? 'border-blue-600 bg-blue-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <p className="text-sm font-semibold text-gray-800">{valor.label}</p>
                        </button>
                      ))}
                    </div>
                    
                    <div className="border-t border-gray-200 pt-4">
                      <button
                        onClick={() => setValorRecarga('outro')}
                        className={`w-full p-3 rounded-xl border-2 transition-all duration-200 ${
                          valorRecarga === 'outro'
                            ? 'border-blue-600 bg-blue-50 text-blue-700'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <span className="font-semibold">Outro valor</span>
                      </button>
                      
                      {valorRecarga === 'outro' && (
                        <div className="mt-3">
                          <input
                            type="number"
                            placeholder="Digite o valor"
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                            min="5"
                            max="500"
                            onChange={(e) => setValorRecarga(e.target.value)}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Etapa 4: Dados do Cliente */}
              {recargaStep === 4 && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Seus dados para pagamento
                  </h3>
                  <div className="mb-4">
                    <div className="flex items-center space-x-3 mb-4 p-3 bg-gray-50 rounded-xl">
                      <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-md p-2 border">
                        <img 
                          src={operadoras.find(op => op.nome === selectedOperadora)?.logo} 
                          alt={`Logo ${selectedOperadora}`}
                          className="w-full h-full object-contain"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            e.currentTarget.nextElementSibling.style.display = 'flex';
                          }}
                        />
                        <div className={`w-full h-full ${operadoras.find(op => op.nome === selectedOperadora)?.cor} rounded-lg hidden items-center justify-center font-bold text-xs ${operadoras.find(op => op.nome === selectedOperadora)?.texto}`}>
                          {selectedOperadora}
                        </div>
                      </div>
                      <div>
                        <span className="font-medium text-gray-700">{selectedOperadora}</span>
                        <p className="text-sm text-gray-500">{numeroTelefone} • R$ {valorRecarga},00</p>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Nome completo
                        </label>
                        <input
                          type="text"
                          value={customerData.name}
                          onChange={(e) => setCustomerData(prev => ({ ...prev, name: e.target.value }))}
                          placeholder="Digite seu nome completo"
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          E-mail
                        </label>
                        <input
                          type="email"
                          value={customerData.email}
                          onChange={(e) => setCustomerData(prev => ({ ...prev, email: e.target.value }))}
                          placeholder="seu@email.com"
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          CPF
                        </label>
                        <input
                          type="text"
                          value={customerData.cpf}
                          onChange={handleCPFChange}
                          placeholder="000.000.000-00"
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                          maxLength={14}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Etapa 5: Pagamento PIX */}
              {recargaStep === 5 && paymentData && (
                <div className="text-center">
                  <div className="mb-6">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Copy className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      Pague com PIX
                    </h3>
                    <p className="text-gray-600 mb-4">
                      Copie o código PIX e cole no seu banco
                    </p>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-6 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Código PIX (Copia e Cola)
                      </label>
                      <div className="flex">
                        <input
                          type="text"
                          value={paymentData.pix.qrcode}
                          readOnly
                          className="flex-1 px-4 py-3 border border-gray-300 rounded-l-xl bg-white text-sm font-mono"
                        />
                        <button
                          onClick={copyQRCode}
                          className="px-6 py-3 bg-blue-600 text-white rounded-r-xl hover:bg-blue-700 transition-colors flex items-center font-semibold"
                        >
                          {qrCodeCopied ? (
                            <>
                              <CheckCircle2 className="w-5 h-5 mr-2" />
                              Copiado!
                            </>
                          ) : (
                            <>
                              <Copy className="w-5 h-5 mr-2" />
                              Copiar
                            </>
                          )}
                        </button>
                      </div>
                      {qrCodeCopied && (
                        <p className="text-green-600 text-sm mt-2 font-medium">✅ Código PIX copiado com sucesso!</p>
                      )}
                    </div>
                  </div>

                  <div className="bg-blue-50 rounded-xl p-4 mb-6">
                    <h4 className="font-semibold text-blue-900 mb-2">Resumo do Pedido</h4>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-blue-700">Operadora:</span>
                        <span className="font-medium text-blue-900">{selectedOperadora}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-blue-700">Número:</span>
                        <span className="font-medium text-blue-900">{numeroTelefone}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-blue-700">Valor:</span>
                        <span className="font-bold text-blue-900">R$ {valorRecarga},00</span>
                      </div>
                      <div className="flex justify-between border-t border-blue-200 pt-2 mt-2">
                        <span className="text-blue-700">ID do Pagamento:</span>
                        <span className="font-mono text-xs text-blue-900">{paymentData.id}</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-sm text-gray-600 space-y-2">
                    <div className="bg-blue-50 rounded-lg p-4">
                      <h5 className="font-semibold text-blue-900 mb-2">Como pagar:</h5>
                      <div className="text-left space-y-1 text-sm text-blue-800">
                        <p>1. Copie o código PIX acima</p>
                        <p>2. Abra o app do seu banco</p>
                        <p>3. Escolha a opção PIX → Copia e Cola</p>
                        <p>4. Cole o código e confirme o pagamento</p>
                      </div>
                    </div>
                    <div className="text-xs text-gray-500 mt-4 space-y-1">
                      <p>• O pagamento expira em 24 horas</p>
                      <p>• Após o pagamento, a recarga será processada automaticamente</p>
                      <p>• Você receberá uma confirmação por e-mail</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer do Modal */}
            <div className="p-6 border-t border-gray-100">
              {recargaStep < 4 ? (
                <button
                  onClick={nextStep}
                  disabled={
                    (recargaStep === 1 && !canProceedStep1) ||
                    (recargaStep === 2 && !canProceedStep2) ||
                    (recargaStep === 3 && !canProceedStep3)
                  }
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white py-3 rounded-xl font-semibold transition-colors flex items-center justify-center"
                >
                  Continuar
                  <ArrowRight className="ml-2 w-5 h-5" />
                </button>
              ) : recargaStep === 4 ? (
                <div className="space-y-4">
                  <div className="bg-gray-50 rounded-xl p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Resumo da Recarga</h4>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Operadora:</span>
                        <span className="font-medium">{selectedOperadora}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Número:</span>
                        <span className="font-medium">{numeroTelefone}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Valor:</span>
                        <span className="font-bold text-blue-600">R$ {valorRecarga},00</span>
                      </div>
                    </div>
                  </div>
                  
                  <button
                    onClick={processRecarga}
                    disabled={!canProceedStep4 || isProcessingPayment}
                    className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white py-3 rounded-xl font-semibold transition-colors flex items-center justify-center"
                  >
                    {isProcessingPayment ? (
                      <>
                        <Loader2 className="mr-2 w-5 h-5 animate-spin" />
                        Processando...
                      </>
                    ) : (
                      <>
                        <CreditCard className="mr-2 w-5 h-5" />
                        Gerar PIX
                      </>
                    )}
                  </button>
                </div>
              ) : (
                <button
                  onClick={closeRecargaModal}
                  className="w-full bg-gray-600 hover:bg-gray-700 text-white py-3 rounded-xl font-semibold transition-colors"
                >
                  Fechar
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;