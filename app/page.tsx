"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Gift, Clock, Sparkles, BookOpen, Instagram, FileText, CheckCircle, Apple, Leaf } from "lucide-react"
import Image from "next/image"

export default function LandingPage() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const [timeLeft, setTimeLeft] = useState(5 * 60) // 5 minutos em segundos

  const heroImages = [
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xQri5VPzUfASygiMktuqz7gWunBqmL.png",
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-aSrK6gqRt1caSNSwQygvXUNnwSZnrU.png",
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-IOfCm49QNG6K5yjXNXrRiINf1t64VD.png",
  ]

  const testimonials = [
    {
      name: "Carla Mendes",
      text: "Esses geladinhos foram um sucesso! Vendi 50 unidades no primeiro final de semana. As crianças adoraram!",
      rating: 5,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-LOHwxoDZVFcRnBzRhwl2dRktpzVxRa.png",
      location: "Salvador, BA",
    },
    {
      name: "Ana Paula Silva",
      text: "As vitaminas com frutas ficaram lindas! Meus clientes pedem toda semana. Já faturei R$800 este mês!",
      rating: 5,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-bntAtYRG8cGUlr0Pc5TCbDv8fIrfGd.png",
      location: "Curitiba, PR",
    },
    {
      name: "Mariana Costa",
      text: "Nunca imaginei que pães doces saudáveis venderiam tanto! Minha agenda está sempre lotada de encomendas.",
      rating: 5,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Jaic8Zo0EULikaICI9XnHzpkWmmrJq.png",
      location: "Brasília, DF",
    },
  ]

  const testimonialResults = [
    {
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-N0TqfXNUTke2buAIl98JYQYzvSGw1R.png",
      title: "Geladinhos Naturais",
      person: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-LOHwxoDZVFcRnBzRhwl2dRktpzVxRa.png",
      name: "Carla Mendes",
      testimonial:
        "Esses geladinhos foram um sucesso! Vendi 50 unidades no primeiro final de semana. As crianças adoraram!",
      location: "Salvador, BA",
    },
    {
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-cQz1p7AbMuuSa54U5ytwjqj8qWfAlR.png",
      title: "Vitaminas Coloridas",
      person: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-bntAtYRG8cGUlr0Pc5TCbDv8fIrfGd.png",
      name: "Ana Paula Silva",
      testimonial:
        "As vitaminas com frutas ficaram lindas! Meus clientes pedem toda semana. Já faturei R$800 este mês!",
      location: "Curitiba, PR",
    },
    {
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-hT3IbmuLq3b9YvtqvchuZxKZotrshn.png",
      title: "Pães e Bolos Saudáveis",
      person: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Jaic8Zo0EULikaICI9XnHzpkWmmrJq.png",
      name: "Mariana Costa",
      testimonial:
        "Nunca imaginei que pães doces saudáveis venderiam tanto! Minha agenda está sempre lotada de encomendas.",
      location: "Brasília, DF",
    },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 3500)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 3)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          return 5 * 60 // Reset para 5 minutos quando chegar a 0
        }
        return prevTime - 1
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes.toString().padStart(2, "0")}:${remainingSeconds.toString().padStart(2, "0")}`
  }

  return (
    <>
      {/* Red Headline Banner */}
      <div className="bg-red-600 text-white py-3 px-4 text-center font-bold text-sm md:text-base">
        🔥 ÚLTIMAS VAGAS COM DESCONTO – 91% DAS VAGAS JÁ ESGOTARAM | 🕒 {formatTime(timeLeft)}
      </div>
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-blue-50">
        {/* Hero Section */}
        <section className="relative min-h-screen overflow-hidden">
          {/* Background Carousel with Enhanced Fade Effect */}
          <div className="absolute inset-0">
            {heroImages.map((image, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-all duration-2000 ease-in-out ${
                  index === currentSlide ? "opacity-100 scale-10" : "opacity-0 scale-105"
                }`}
              >
                <Image
                  src={image || "/placeholder.svg"}
                  alt={`Doces saudáveis ${index + 1}`}
                  fill
                  className="object-cover"
                  priority={index === 0}
                />
                {/* Dark gradient overlay for elegant contrast */}
                <div className="absolute inset-0 bg-gradient-to-br from-gray-900/40 via-black/30 to-gray-800/50" />
              </div>
            ))}

            {/* Additional dark gradient overlay for text contrast */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
          </div>

          {/* Floating Decorative Elements */}
          <div className="absolute top-20 left-10 animate-bounce">
            <Apple className="w-8 h-8 text-rose-300 opacity-60" />
          </div>
          <div className="absolute top-32 right-16 animate-pulse">
            <Leaf className="w-6 h-6 text-emerald-300 opacity-60" />
          </div>
          <div className="absolute bottom-40 left-16 animate-bounce delay-1000">
            <Heart className="w-6 h-6 text-pink-300 fill-current opacity-60" />
          </div>
          <div className="absolute top-60 right-32 animate-pulse delay-500">
            <Sparkles className="w-5 h-5 text-gold opacity-60" />
          </div>

          <div className="relative z-10 container mx-auto px-4 py-20 text-center">
            <div
              className={`max-w-5xl mx-auto transition-all duration-1000 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight text-white">
                🍓{" "}
                <span className="bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 bg-clip-text text-transparent">
                  +50 Receitas com Frutas
                </span>{" "}
                que Já Me Renderam{" "}
                <span className="bg-gradient-to-r from-green-400 via-emerald-500 to-green-600 bg-clip-text text-transparent">
                  Mais de R$2.000
                </span>
              </h1>

              <p className="text-xl md:text-2xl text-white mb-10 max-w-4xl mx-auto leading-relaxed drop-shadow-lg">
                <span className="font-semibold bg-gradient-to-r from-sky-300 via-blue-300 to-cyan-300 bg-clip-text text-transparent">
                  Doces saudáveis, lindos e lucrativos
                </span>{" "}
                — transforme frutas simples em receitas que vendem todos os dias!
                <br />
                Aprenda com a <span className="font-bold text-pink-300">Juju Confeita</span> e comece sua renda extra
                por apenas <span className="font-bold text-2xl text-yellow-300 ml-2">R$17,90</span>.
              </p>

              <Button
                size="lg"
                className="bg-gradient-to-r from-rose-400 to-pink-500 hover:from-rose-500 hover:to-pink-600 text-white px-10 py-5 text-xl rounded-full shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
                onClick={() => scrollToSection("final-cta")}
              >
                <Heart className="w-6 h-6 mr-3 fill-current" />
                Quero as Receitas!
              </Button>
            </div>
          </div>
        </section>

        {/* Pain Section */}
        <section className="py-20 bg-gradient-to-r from-rose-50 to-pink-50">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto text-center">
              <div className="mb-12">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/hgijkh-imfUmDJ2hEIkZpiGyRxKG0vAwNxNeW.png"
                  alt="Transformação de jambus - antes e depois"
                  width={800}
                  height={600}
                  className="mx-auto rounded-2xl shadow-2xl"
                />
              </div>

              <div className="relative bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50 rounded-3xl p-10 border-2 border-rose-300 shadow-2xl overflow-hidden">
                {/* Decorative background elements */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-rose-300/20 to-pink-300/20 rounded-full blur-2xl"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-purple-300/20 to-rose-300/20 rounded-full blur-xl"></div>

                {/* Floating decorative icons */}
                <div className="absolute top-4 right-6 animate-bounce">
                  <Sparkles className="w-6 h-6 text-rose-400 opacity-60" />
                </div>
                <div className="absolute bottom-4 left-6 animate-pulse">
                  <Heart className="w-5 h-5 text-pink-400 fill-current opacity-60" />
                </div>

                <div className="relative z-10">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 text-center leading-tight">
                    <span className="bg-gradient-to-r from-rose-600 via-pink-600 to-purple-600 bg-clip-text text-transparent">
                      Cansado de desperdiçar jambus
                    </span>
                    <br />
                    <span className="text-gray-700">por não saber preparar do jeito certo?</span>
                  </h2>
                  <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-rose-200/50 shadow-lg">
                    <p className="text-xl text-gray-700 leading-relaxed text-center">
                      Com a técnica correta, você transforma frutos amassados em
                      <span className="font-bold bg-gradient-to-r from-gold via-yellow-500 to-orange-500 bg-clip-text text-transparent">
                        {" "}
                        verdadeiras joias
                      </span>
                      <br />
                      prontas para encantar seus clientes!
                      <span className="text-2xl ml-2">🌟</span>
                    </p>
                  </div>
                </div>

                {/* Subtle glow effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-rose-400/5 via-pink-400/5 to-purple-400/5 rounded-3xl"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Solution Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                  A Solução que Você Estava Procurando! 🌟
                </h2>
                <div className="w-32 h-1 bg-gradient-to-r from-rose-400 to-gold mx-auto mb-8"></div>
              </div>

              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <div className="mb-8">
                    <Image
                      src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/jkbk-yjS76qX1IBkKwEuRk15MycCqdi1ofk.png"
                      alt="Juju Confeita - Chef especialista em doces saudáveis"
                      width={150}
                      height={150}
                      className="rounded-full mx-auto lg:mx-0 border-4 border-rose-200 shadow-xl"
                    />
                  </div>

                  <div className="space-y-6 text-lg text-gray-700">
                    <p>
                      A <span className="font-bold text-rose-600">Juju Confeita</span> já vendeu mais de
                      <span className="font-bold text-gold"> R$2.000</span> com essas receitas saudáveis!
                    </p>

                    <p>
                      Mais de <span className="font-bold text-emerald-600">100 mulheres</span> já colocaram a mão na
                      massa com sucesso e estão faturando todos os meses! 💪
                    </p>

                    <div className="bg-gradient-to-r from-gold/20 to-yellow-100 rounded-xl p-6 border-l-4 border-gold">
                      <p className="text-xl font-semibold text-gray-800">
                        "Você não precisa ser chef — só precisa dos segredinhos certos." ✨
                      </p>
                    </div>
                  </div>
                </div>

                <div className="relative">
                  <div className="bg-gradient-to-br from-rose-100 to-pink-100 rounded-2xl p-8 shadow-xl">
                    <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Por que funciona? 🎯</h3>

                    <div className="space-y-4">
                      {[
                        "Receitas testadas e aprovadas por clientes reais",
                        "Ingredientes naturais que as pessoas confiam",
                        "Visual Instagram-friendly que vende sozinho",
                        "Precificação estratégica para máximo lucro",
                      ].map((item, index) => (
                        <div key={index} className="flex items-center space-x-3">
                          <CheckCircle className="w-6 h-6 text-emerald-500 flex-shrink-0" />
                          <span className="text-gray-700">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What You'll Receive Section */}
        <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                Acesso à Minha Plataforma Exclusiva de Receitas com Frutas 🎁
              </h2>
              <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                Uma plataforma digital completa e organizada, criada especialmente para você transformar frutas simples
                em doces irresistíveis que vendem muito!
              </p>
            </div>

            {/* Main Recipes */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-center text-gray-800 mb-8">✨ +50 Receitas da Plataforma</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {[
                  {
                    image:
                      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-qSRC27zJ1L7RF0CQSB5AlI7UYMwgmD.png",
                    title: "Saladas de Frutas Premium",
                    desc: "Combinações coloridas e saudáveis em copos elegantes que chamam atenção e vendem muito",
                  },
                  {
                    image:
                      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-MrCZ3j5LIk4FBWxxnbd93wtv1CYfR8.png",
                    title: "Picolés Naturais",
                    desc: "Geladinhos artesanais com pedaços de frutas frescas, sucesso garantido no verão",
                  },
                  {
                    image:
                      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-EssZ5jD0RfdMhLMtUxx857hWy9ghYK.png",
                    title: "Pães Doces Artesanais",
                    desc: "Receitas de pães doces em formato de rosa, perfeitos para café da manhã especial",
                  },
                ].map((item, index) => (
                  <Card
                    key={index}
                    className="group hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border-2 border-transparent hover:border-rose-200 overflow-hidden"
                  >
                    <CardContent className="p-0">
                      <div className="relative h-48 overflow-hidden">
                        <Image
                          src={item.image || "/placeholder.svg"}
                          alt={item.title}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>
                      <div className="p-6 text-center">
                        <h3 className="font-bold text-lg text-gray-800 mb-3">{item.title}</h3>
                        <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              {/* +50 Receitas Container */}
              <div className="mt-12 bg-gradient-to-r from-emerald-50 to-green-50 rounded-3xl p-8 border-2 border-emerald-200 shadow-xl">
                <div className="text-center">
                  <div className="mb-6">
                    <Badge className="bg-gradient-to-r from-emerald-500 to-green-500 text-white text-lg px-6 py-3 mb-4">
                      <Sparkles className="w-5 h-5 mr-2" />
                      MUITO MAIS CONTEÚDO
                    </Badge>
                    <h4 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">🎉 +50 Receitas Além Dessas!</h4>
                    <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
                      Estas são apenas algumas das receitas incríveis que você vai encontrar na plataforma. São mais de{" "}
                      <span className="font-bold text-emerald-600">50 receitas exclusivas</span> com frutas, todas
                      testadas e aprovadas, esperando por você!
                    </p>
                  </div>

                  <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                    <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-emerald-100 shadow-lg">
                      <div className="text-3xl mb-3">🍓</div>
                      <h5 className="font-bold text-gray-800 mb-2">Sobremesas com Morango</h5>
                      <p className="text-gray-600 text-sm">Mousses, tortas e doces irresistíveis</p>
                    </div>

                    <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-emerald-100 shadow-lg">
                      <div className="text-3xl mb-3">🥭</div>
                      <h5 className="font-bold text-gray-800 mb-2">Delícias com Manga</h5>
                      <p className="text-gray-600 text-sm">Pudins, vitaminas e gelados especiais</p>
                    </div>

                    <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-emerald-100 shadow-lg">
                      <div className="text-3xl mb-3">🍌</div>
                      <h5 className="font-bold text-gray-800 mb-2">Receitas com Banana</h5>
                      <p className="text-gray-600 text-sm">Bolos, pães e smoothies nutritivos</p>
                    </div>
                  </div>

                  <div className="mt-8">
                    <p className="text-emerald-700 font-semibold text-lg">
                      ✨ E muito mais esperando por você na plataforma completa!
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bonus Section */}
            <div className="bg-gradient-to-r from-gold/10 to-yellow-50 rounded-2xl p-8 border-2 border-gold/20">
              <div className="text-center mb-8">
                <Badge className="bg-gold text-white text-lg px-6 py-2 mb-4">
                  <Gift className="w-5 h-5 mr-2" />
                  BÔNUS ESPECIAIS
                </Badge>
                <h3 className="text-2xl font-bold text-gray-800">🎉 Bônus de Inverno Exclusivos</h3>
                <p className="text-gray-600 mt-2">
                  Além das receitas com frutas, você ganha acesso a estas delícias especiais para os dias frios!
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                {[
                  {
                    image:
                      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image.png-uvd35AtnzWj6l9Y0exN7Kq2bn95YWS.jpeg",
                    title: "Panquecas de Chocolate Premium",
                    desc: "Panquecas fofas e irresistíveis com cobertura de chocolate especial, perfeitas para os dias frios de inverno",
                    badge: "BÔNUS DE INVERNO 1",
                  },
                  {
                    image:
                      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-4VysYeBfbRHkWxCcLMBRAH27WX8fwN.png",
                    title: "Sopa Fitness Nutritiva",
                    desc: "Sopa saudável e reconfortante com vegetais frescos e proteínas, ideal para manter a forma no inverno",
                    badge: "BÔNUS DE INVERNO 2",
                  },
                ].map((item, index) => (
                  <Card
                    key={index}
                    className="group hover:shadow-xl transition-all duration-300 border-2 border-gold/30 hover:border-gold overflow-hidden"
                  >
                    <CardContent className="p-0">
                      <div className="relative">
                        <div className="relative h-48 overflow-hidden">
                          <Image
                            src={item.image || "/placeholder.svg"}
                            alt={item.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <Badge className="absolute top-4 right-4 bg-gold text-white">{item.badge}</Badge>
                      </div>
                      <div className="p-6 text-center">
                        <h3 className="font-bold text-lg text-gray-800 mb-3">{item.title}</h3>
                        <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Platform Features */}
            <div className="mt-20 relative">
              {/* Background decoration */}
              <div className="absolute inset-0 bg-gradient-to-r from-rose-50/50 via-purple-50/30 to-blue-50/50 rounded-3xl transform -rotate-1"></div>
              <div className="absolute inset-0 bg-gradient-to-l from-pink-50/40 via-white/20 to-rose-50/40 rounded-3xl transform rotate-1"></div>

              <div className="relative bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-rose-100/50">
                <div className="text-center mb-12">
                  <Badge className="bg-gradient-to-r from-rose-500 to-pink-500 text-white text-sm px-6 py-2 mb-4">
                    <Sparkles className="w-4 h-4 mr-2" />
                    PLATAFORMA PREMIUM
                  </Badge>
                  <h3 className="text-3xl font-bold text-gray-800 mb-4">Tecnologia de Ponta para Seu Sucesso</h3>
                  <p className="text-gray-600 max-w-2xl mx-auto">
                    Uma experiência digital única, pensada nos mínimos detalhes para facilitar seu aprendizado e
                    maximizar seus resultados
                  </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                  {[
                    {
                      icon: <BookOpen className="w-10 h-10" />,
                      title: "Interface Intuitiva",
                      desc: "Design moderno e responsivo com navegação simplificada. Todas as receitas organizadas por categorias e níveis de dificuldade",
                      color: "from-rose-500 to-pink-600",
                      bgColor: "from-rose-50 to-pink-50",
                    },
                    {
                      icon: <Instagram className="w-10 h-10" />,
                      title: "Galeria Profissional",
                      desc: "Fotos em alta resolução com múltiplos ângulos, vídeos demonstrativos e dicas visuais para resultados perfeitos",
                      color: "from-purple-500 to-pink-600",
                      bgColor: "from-purple-50 to-pink-50",
                    },
                    {
                      icon: <FileText className="w-10 h-10" />,
                      title: "Guias Completos",
                      desc: "Instruções detalhadas com timer integrado, calculadora de ingredientes e sistema de notas pessoais",
                      color: "from-emerald-500 to-teal-600",
                      bgColor: "from-emerald-50 to-teal-50",
                    },
                  ].map((item, index) => (
                    <div key={index} className="group relative overflow-hidden">
                      {/* Card background with gradient */}
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${item.bgColor} rounded-2xl transform transition-transform duration-500 group-hover:scale-105`}
                      ></div>

                      {/* Card content */}
                      <div className="relative p-8 h-full flex flex-col">
                        {/* Icon container with floating effect */}
                        <div className="relative mb-6">
                          <div
                            className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${item.color} text-white shadow-lg transform transition-all duration-500 group-hover:scale-110 group-hover:-translate-y-2`}
                          >
                            {item.icon}
                          </div>
                          {/* Glow effect */}
                          <div
                            className={`absolute inset-0 bg-gradient-to-r ${item.color} rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`}
                          ></div>
                        </div>

                        <h4 className="font-bold text-xl text-gray-800 mb-4 group-hover:text-gray-900 transition-colors">
                          {item.title}
                        </h4>

                        <p className="text-gray-600 leading-relaxed flex-grow group-hover:text-gray-700 transition-colors">
                          {item.desc}
                        </p>

                        {/* Decorative elements */}
                        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <Sparkles className="w-5 h-5 text-rose-300" />
                        </div>

                        {/* Bottom accent line */}
                        <div
                          className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${item.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-b-2xl`}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Bottom decorative element */}
                <div className="flex justify-center mt-12">
                  <div className="flex space-x-2">
                    {[...Array(3)].map((_, i) => (
                      <div
                        key={i}
                        className="w-2 h-2 rounded-full bg-gradient-to-r from-rose-400 to-pink-500 animate-pulse"
                        style={{ animationDelay: `${i * 0.2}s` }}
                      ></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Access Details */}
            <div className="mt-16 bg-white rounded-2xl p-8 shadow-xl border-2 border-rose-100">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">🔐 Acesso Vitalício à Plataforma</h3>
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div className="text-left space-y-4">
                    {[
                      "✅ Acesso imediato após a compra",
                      "✅ Login exclusivo na plataforma",
                      "✅ Receitas organizadas por categorias",
                      "✅ Atualizações gratuitas de novas receitas",
                      "✅ Suporte técnico incluído",
                      "✅ Acesso pelo celular, tablet ou computador",
                    ].map((item, index) => (
                      <p key={index} className="text-gray-700 flex items-center">
                        <span className="mr-2">{item}</span>
                      </p>
                    ))}
                  </div>
                  <div className="text-center">
                    <div className="bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-2xl p-6">
                      <p className="text-lg mb-2">Valor da Plataforma:</p>
                      <div className="text-3xl font-bold mb-2 line-through opacity-70">R$ 297</div>
                      <div className="text-4xl font-bold mb-2">R$ 17,90</div>
                      <p className="text-rose-100 text-sm">Oferta especial de lançamento!</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-8 md:px-16 lg:px-24">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                Mulheres que já estão vendendo seus doces com nossas receitas! 💪
              </h2>
              <p className="text-xl text-gray-600">Veja os resultados reais de quem aplicou as receitas</p>
            </div>

            <div className="max-w-6xl mx-auto">
              {/* Image Carousel */}
              <div className="relative mb-12">
                <div className="overflow-hidden rounded-2xl shadow-2xl">
                  <div className="relative h-96 md:h-[500px]">
                    {testimonialResults.map((result, index) => (
                      <div
                        key={index}
                        className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                          index === currentSlide % 3 ? "opacity-100 scale-100" : "opacity-0 scale-105"
                        }`}
                      >
                        <Image
                          src={result.image || "/placeholder.svg"}
                          alt={result.title}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />

                        {/* Overlay with person info */}
                        <div className="absolute bottom-8 left-8 right-8 text-white">
                          <div className="bg-black/40 backdrop-blur-sm rounded-xl p-4">
                            <div className="flex items-center space-x-4 mb-4">
                              <Image
                                src={result.person || "/placeholder.svg"}
                                alt={result.name}
                                width={60}
                                height={60}
                                className="rounded-full border-2 border-white"
                              />
                              <div>
                                <p className="font-bold text-base">{result.name}</p>
                                <p className="text-xs opacity-90">{result.location}</p>
                              </div>
                            </div>
                            <p className="text-base font-medium mb-2">"{result.testimonial}"</p>
                            <p className="text-xs opacity-90">✨ {result.title}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Carousel indicators */}
              </div>

              {/* Testimonial Card */}

              {/* Testimonial indicators */}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-rose-600 via-pink-600 to-purple-600 text-white relative overflow-hidden">
          {/* Animated background elements */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-10 left-10 animate-bounce">
              <Heart className="w-12 h-12 fill-current text-rose-300" />
            </div>
            <div className="absolute top-20 right-20 animate-pulse">
              <Sparkles className="w-8 h-8 text-yellow-300" />
            </div>
            <div className="absolute bottom-20 left-20 animate-bounce delay-1000">
              <Apple className="w-10 h-10 text-emerald-300" />
            </div>
            <div className="absolute top-1/2 left-1/4 animate-pulse delay-500">
              <Gift className="w-6 h-6 text-pink-300" />
            </div>
            <div className="absolute bottom-1/3 right-1/4 animate-bounce delay-700">
              <Leaf className="w-7 h-7 text-green-300" />
            </div>
          </div>

          {/* Floating particles effect */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(15)].map((_, i) => (
              <div
                key={i}
                className="absolute w-2 h-2 bg-white/20 rounded-full animate-pulse"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${2 + Math.random() * 2}s`,
                }}
              />
            ))}
          </div>

          <div className="container mx-auto px-4 text-center relative z-10">
            <div className="max-w-4xl mx-auto">
              {/* Urgency Badge */}
              <div className="mb-8 relative">
                <Badge className="bg-red-500 text-white border-red-400 text-lg px-8 py-4 rounded-full shadow-2xl animate-pulse">
                  <Clock className="w-6 h-6 mr-2" />🔥 ÚLTIMAS HORAS - DESCONTO EXPIRA EM BREVE! 🔥
                </Badge>
                <div className="absolute inset-0 bg-red-400 rounded-full blur-xl opacity-30 animate-ping"></div>
              </div>

              {/* Main Headline */}
              <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight">
                <span className="bg-gradient-to-r from-yellow-300 via-white to-yellow-300 bg-clip-text text-transparent">
                  Não Perca Esta Oportunidade Única!
                </span>
                <br />
                <span className="text-white drop-shadow-2xl">Comece Hoje Mesmo! 💕</span>
              </h2>

              {/* Value Proposition */}
              <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 mb-8 border-2 border-white/30 shadow-2xl">
                <p className="text-xl md:text-2xl mb-6 font-semibold leading-relaxed">
                  Por apenas <span className="text-yellow-300 font-bold text-3xl">R$ 17,90</span> você terá acesso a:
                </p>

                <div className="grid md:grid-cols-2 gap-6 text-left">
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-6 h-6 text-emerald-300 flex-shrink-0" />
                      <span className="text-rose-100">+50 receitas exclusivas testadas</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-6 h-6 text-emerald-300 flex-shrink-0" />
                      <span className="text-rose-100">Plataforma digital premium</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-6 h-6 text-emerald-300 flex-shrink-0" />
                      <span className="text-rose-100">Bônus: Pães e bolos especiais</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-6 h-6 text-emerald-300 flex-shrink-0" />
                      <span className="text-rose-100">Acesso vitalício</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-6 h-6 text-emerald-300 flex-shrink-0" />
                      <span className="text-rose-100">Suporte técnico incluído</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-6 h-6 text-emerald-300 flex-shrink-0" />
                      <span className="text-rose-100">Atualizações gratuitas</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Price Display */}
              <div className="relative mb-10">
                <div className="bg-gradient-to-r from-yellow-400 to-orange-400 rounded-3xl p-8 shadow-2xl border-4 border-white/30 transform hover:scale-105 transition-all duration-300">
                  <div className="flex items-center justify-center mb-4">
                    <div className="text-2xl md:text-3xl font-bold text-gray-800 line-through opacity-70 mr-4">
                      R$ 297,00
                    </div>
                    <Badge className="bg-red-500 text-white px-4 py-2 text-lg font-bold animate-bounce">94% OFF</Badge>
                  </div>
                  <div className="text-6xl md:text-8xl font-black text-gray-800 mb-4 drop-shadow-lg">R$ 17,90</div>
                  <p className="text-gray-700 font-semibold text-lg">💳 12x de R$ 1,49 no cartão | À vista no PIX</p>
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-3xl blur-2xl opacity-30 -z-10"></div>
              </div>

              {/* CTA Button */}
              <div className="relative mb-8">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white px-8 md:px-16 py-6 md:py-8 text-lg md:text-2xl lg:text-3xl rounded-full shadow-2xl hover:shadow-3xl transform hover:scale-110 transition-all duration-300 font-black border-4 border-white/30 relative overflow-hidden w-full max-w-md mx-auto"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"></div>
                  <div className="relative flex items-center justify-center">
                    <Heart className="w-6 h-6 md:w-8 md:h-8 mr-2 md:mr-4 fill-current animate-pulse" />
                    <span className="text-center">🚀 QUERO COMEÇAR AGORA!</span>
                    <Sparkles className="w-6 h-6 md:w-8 md:h-8 ml-2 md:ml-4 animate-spin" />
                  </div>
                </Button>
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-green-500 rounded-full blur-xl opacity-50 animate-pulse -z-10"></div>
              </div>

              {/* Trust Signals */}
              <div className="grid md:grid-cols-3 gap-6 mb-8 text-sm">
                <div className="flex items-center justify-center space-x-2 bg-white/10 rounded-full px-4 py-2">
                  <CheckCircle className="w-5 h-5 text-emerald-300" />
                  <span>Acesso Imediato</span>
                </div>
                <div className="flex items-center justify-center space-x-2 bg-white/10 rounded-full px-4 py-2">
                  <CheckCircle className="w-5 h-5 text-emerald-300" />
                  <span>Garantia 7 dias</span>
                </div>
                <div className="flex items-center justify-center space-x-2 bg-white/10 rounded-full px-4 py-2">
                  <CheckCircle className="w-5 h-5 text-emerald-300" />
                  <span>Compra Segura</span>
                </div>
              </div>

              {/* Final Urgency */}
              <div className="bg-red-500/20 border-2 border-red-400 rounded-2xl p-6 backdrop-blur-sm">
                <p className="text-lg font-bold text-yellow-300 mb-2">⚠️ ATENÇÃO: Apenas 47 vagas restantes!</p>
                <p className="text-rose-100">
                  Esta oferta especial pode sair do ar a qualquer momento. Não perca sua chance de transformar sua vida!
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">Perguntas Frequentes 🤔</h2>
                <p className="text-xl text-gray-600">Tire suas dúvidas antes de começar sua jornada de sucesso!</p>
              </div>

              <div className="space-y-6">
                {[
                  {
                    question: "Como funciona o acesso à plataforma?",
                    answer:
                      "Após a confirmação do pagamento, você receberá por email seus dados de acesso (login e senha) para entrar na plataforma exclusiva. O acesso é imediato e vitalício, podendo ser usado em qualquer dispositivo (celular, tablet ou computador).",
                  },
                  {
                    question: "As receitas são realmente fáceis de fazer?",
                    answer:
                      "Sim! Todas as receitas foram desenvolvidas pensando em iniciantes. Cada uma vem com instruções passo a passo, fotos detalhadas e dicas especiais. Você não precisa ser chef para ter sucesso - apenas seguir as orientações.",
                  },
                  {
                    question: "Quanto posso ganhar vendendo essas receitas?",
                    answer:
                      "O lucro varia conforme sua dedicação e região, mas nossas alunas relatam faturamentos de R$500 a R$2.000 por mês. Algumas receitas têm margem de lucro de até 300%! O importante é começar e ir crescendo gradualmente.",
                  },
                  {
                    question: "Preciso de equipamentos caros para começar?",
                    answer:
                      "Não! A maioria das receitas usa utensílios básicos que você já tem em casa: liquidificador, formas simples, panelas comuns. Algumas receitas nem precisam de forno! Investimento inicial muito baixo.",
                  },
                  {
                    question: "E se eu não conseguir vender ou não gostar do conteúdo?",
                    answer:
                      "Oferecemos garantia de 7 dias. Se por qualquer motivo você não ficar satisfeita, devolvemos 100% do seu dinheiro, sem perguntas. Sua satisfação é nossa prioridade!",
                  },
                ].map((faq, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-2xl p-6 shadow-lg border border-rose-100 hover:shadow-xl transition-all duration-300"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-rose-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                        {index + 1}
                      </div>
                      <div className="flex-grow">
                        <h3 className="text-lg font-bold text-gray-800 mb-3">{faq.question}</h3>
                        <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA dentro do FAQ */}
              <div className="mt-12 text-center"></div>
            </div>
          </div>
        </section>
        {/* Contact Section */}

        {/* Footer */}
        <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white relative overflow-hidden">
          {/* Decorative background elements */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 animate-pulse">
              <Heart className="w-16 h-16 fill-current text-rose-300" />
            </div>
            <div className="absolute top-20 right-20 animate-bounce">
              <Sparkles className="w-12 h-12 text-yellow-300" />
            </div>
            <div className="absolute bottom-20 left-20 animate-pulse delay-1000">
              <Apple className="w-14 h-14 text-emerald-300" />
            </div>
            <div className="absolute bottom-32 right-32 animate-bounce delay-500">
              <Leaf className="w-10 h-10 text-green-300" />
            </div>
          </div>

          <div className="relative z-10">
            {/* Main Footer Content */}
            <div className="container mx-auto px-4 py-16">
              <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
                {/* Brand Section */}
                <div className="lg:col-span-2">
                  <div className="mb-6">
                    <h3 className="text-3xl font-bold bg-gradient-to-r from-rose-400 via-pink-400 to-purple-400 bg-clip-text text-transparent mb-4">
                      Segredinhos de Doces da Juju
                    </h3>
                    <p className="text-gray-300 leading-relaxed mb-6">
                      Transforme sua paixão por doces saudáveis em uma fonte de renda extra! Mais de 50 receitas
                      exclusivas com frutas, testadas e aprovadas por centenas de mulheres empreendedoras.
                    </p>
                  </div>

                  {/* Social Media */}
                  <div>
                    <h4 className="text-lg font-semibold mb-4 text-rose-300">Siga-nos nas Redes Sociais</h4>
                    <div className="flex space-x-4">
                      <a
                        href="#"
                        className="w-12 h-12 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300 group"
                      >
                        <Instagram className="w-6 h-6 group-hover:animate-pulse" />
                      </a>
                      <a
                        href="https://wa.me/5511978478108"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300 group"
                      >
                        <span className="text-lg group-hover:animate-pulse">💬</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Quick Links */}
                <div>
                  <h4 className="text-lg font-semibold mb-6 text-rose-300">Links Rápidos</h4>
                  <ul className="space-y-3">
                    <li>
                      <a
                        href="#receitas"
                        className="text-gray-300 hover:text-rose-300 transition-colors duration-300 flex items-center group"
                      >
                        <span className="w-2 h-2 bg-rose-400 rounded-full mr-3 group-hover:animate-pulse"></span>
                        Nossas Receitas
                      </a>
                    </li>
                    <li>
                      <a
                        href="#depoimentos"
                        className="text-gray-300 hover:text-rose-300 transition-colors duration-300 flex items-center group"
                      >
                        <span className="w-2 h-2 bg-rose-400 rounded-full mr-3 group-hover:animate-pulse"></span>
                        Depoimentos
                      </a>
                    </li>
                    <li>
                      <a
                        href="#plataforma"
                        className="text-gray-300 hover:text-rose-300 transition-colors duration-300 flex items-center group"
                      >
                        <span className="w-2 h-2 bg-rose-400 rounded-full mr-3 group-hover:animate-pulse"></span>
                        Plataforma
                      </a>
                    </li>
                    <li>
                      <a
                        href="#faq"
                        className="text-gray-300 hover:text-rose-300 transition-colors duration-300 flex items-center group"
                      >
                        <span className="w-2 h-2 bg-rose-400 rounded-full mr-3 group-hover:animate-pulse"></span>
                        Perguntas Frequentes
                      </a>
                    </li>
                  </ul>
                </div>

                {/* Contact Info */}
                <div>
                  <h4 className="text-lg font-semibold mb-6 text-rose-300">Contato & Suporte</h4>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-gradient-to-r from-rose-500 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-sm">📧</span>
                      </div>
                      <div>
                        <p className="text-gray-400 text-sm">Email</p>
                        <a
                          href="mailto:cristina.almeida0689@gmail.com"
                          className="text-gray-300 hover:text-rose-300 transition-colors duration-300 text-sm break-all"
                        >
                          cristina.almeida0689@gmail.com
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-gradient-to-r from-emerald-500 to-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-sm">📱</span>
                      </div>
                      <div>
                        <p className="text-gray-400 text-sm">WhatsApp</p>
                        <a
                          href="https://wa.me/5511978478108"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-300 hover:text-emerald-300 transition-colors duration-300 text-sm"
                        >
                          (11) 97847-8108
                        </a>
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-gray-800 to-gray-700 rounded-lg p-4 border border-gray-600">
                      <p className="text-gray-300 text-sm mb-2">
                        <span className="text-rose-300 font-semibold">Suporte:</span> Segunda a Sexta
                      </p>
                      <p className="text-gray-400 text-xs">Das 9h às 18h</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Guarantee Section */}
            <div className="border-t border-gray-700">
              <div className="container mx-auto px-4 py-8">
                <div className="bg-gradient-to-r from-emerald-900/50 to-green-900/50 rounded-2xl p-6 border border-emerald-700/50">
                  <div className="flex flex-col md:flex-row items-center justify-between">
                    <div className="flex items-center space-x-4 mb-4 md:mb-0">
                      <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-green-500 rounded-full flex items-center justify-center">
                        <CheckCircle className="w-8 h-8" />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-emerald-300">Garantia de 7 Dias</h4>
                        <p className="text-gray-300 text-sm">100% do seu dinheiro de volta se não ficar satisfeita</p>
                      </div>
                    </div>
                    <div className="text-center md:text-right">
                      <p className="text-emerald-300 font-semibold">Compra Segura</p>
                      <p className="text-gray-400 text-sm">Seus dados protegidos</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Footer */}
            <div className="border-t border-gray-700">
              <div className="container mx-auto px-4 py-6">
                <div className="flex flex-col md:flex-row justify-between items-center">
                  <div className="mb-4 md:mb-0">
                    <p className="text-gray-400 text-sm">
                      © 2024 Segredinhos de Doces da Juju. Todos os direitos reservados.
                    </p>
                  </div>

                  <div className="flex flex-wrap justify-center md:justify-end space-x-6 text-sm">
                    <a href="#" className="text-gray-400 hover:text-rose-300 transition-colors duration-300">
                      Política de Privacidade
                    </a>
                    <a href="#" className="text-gray-400 hover:text-rose-300 transition-colors duration-300">
                      Termos de Uso
                    </a>
                    <a href="#" className="text-gray-400 hover:text-rose-300 transition-colors duration-300">
                      Política de Reembolso
                    </a>
                  </div>
                </div>

                {/* Final CTA */}
                <div className="mt-8 text-center"></div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}
