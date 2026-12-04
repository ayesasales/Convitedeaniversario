
import { useEffect, useRef, useState } from 'react'

const URL_APPS_SCRIPT =
  'https://script.google.com/macros/s/AKfycbx96gmfgfqY9_LkrpYYoFLRGUaSmIyzYPUZJS-fy3oVw_jXeZORGUWluL77Gn9fWo8/exec'

const communities = [
  { name: 'Britney Spears: Minha Diva, Minha Vida ♥', members: '1.284.091', image: '/comunidades/britney.jpeg' },
  { name: 'Beliebers Brasil', members: '843.210', image: '/comunidades/justin.jpeg' },
  { name: 'BeyHive Brasil ★', members: '972.450', image: '/comunidades/beyonce.jpeg' },
  { name: 'LDRV', members: '650.320', image: '/comunidades/lana.jpeg' },
  { name: 'Eu amo os anos 2000', members: '328.119', image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=100&h=100&fit=crop' },
  { name: 'Odeio segunda-feira', members: '214.006', image: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=100&h=100&fit=crop' },
  { name: 'Fãs da Adele', members: '5.185.402', image: '/comunidades/adele.jpeg' },
]

const starterScraps = [
  {
    name: 'Sua melhor amiga 💗',
    message: 'Amigaaaa, já estou contando os dias! Vai ser TUDO! 🦋',
    date: '01/12/2026'
  },
  {
    name: 'Orkut',
    message: 'Este espaço está reservado para deixar um recadinho especial para a Emilly!',
    date: '01/12/2026'
  },
]

// CONSULTA OS RECADOS COMPARTILHADOS NA PLANILHA
function buscarRecadosDaPlanilha() {
  return new Promise((resolve, reject) => {
    const callback = `receberRecados_${Date.now()}_${Math.floor(Math.random() * 10000)}`
    const script = document.createElement('script')

    const limpar = () => {
      delete window[callback]
      script.remove()
    }

    const limite = setTimeout(() => {
      limpar()
      reject(new Error('Tempo esgotado ao buscar os recados.'))
    }, 15000)

    window[callback] = (dados) => {
      clearTimeout(limite)
      limpar()

      if (!dados || !dados.sucesso) {
        reject(new Error('Não foi possível carregar os recados.'))
        return
      }

      resolve(dados.recados || [])
    }

    script.onerror = () => {
      clearTimeout(limite)
      limpar()
      reject(new Error('Erro ao conectar com a planilha.'))
    }

    script.src =
      `${URL_APPS_SCRIPT}?acao=listarRecados&callback=${callback}`

    document.body.appendChild(script)
  })
}

function formatarRecados(recados) {
  return recados.map(recado => ({
    name: recado.nome,
    message: recado.mensagem,
    date: recado.data
      ? new Date(recado.data).toLocaleDateString('pt-BR')
      : ''
  }))
}

function App() {
  const audioRef = useRef(null)

  const [isPlaying, setIsPlaying] = useState(false)

  const [scraps, setScraps] = useState(starterScraps)
  const [scrapName, setScrapName] = useState('')
  const [scrapMessage, setScrapMessage] = useState('')
  const [scrapEnviando, setScrapEnviando] = useState(false)
  const [scrapCarregando, setScrapCarregando] = useState(true)

  const [notice, setNotice] = useState('')
  const [activeTab, setActiveTab] = useState('perfil')

  // FORMULÁRIO DE CONFIRMAÇÃO DE PRESENÇA
  const [rsvpNome, setRsvpNome] = useState('')
  const [rsvpPresenca, setRsvpPresenca] = useState('Sim')
  const [rsvpAcompanhantes, setRsvpAcompanhantes] = useState('0')
  const [rsvpNomesAcompanhantes, setRsvpNomesAcompanhantes] = useState('')
  const [rsvpRecado, setRsvpRecado] = useState('')
  const [rsvpEnviando, setRsvpEnviando] = useState(false)
  const [rsvpMensagem, setRsvpMensagem] = useState('')

  // CARREGA OS RECADOS DA PLANILHA AO ABRIR O SITE
  useEffect(() => {
    let ativo = true

    async function carregarRecados() {
      try {
        const dados = await buscarRecadosDaPlanilha()

        if (!ativo) return

        const recadosFormatados = formatarRecados(dados)

        setScraps(
          recadosFormatados.length > 0
            ? recadosFormatados
            : starterScraps
        )
      } catch (error) {
        console.error('Erro ao carregar recados:', error)

        if (ativo) {
          setNotice('Não foi possível atualizar os recados agora.')
        }
      } finally {
        if (ativo) {
          setScrapCarregando(false)
        }
      }
    }

    carregarRecados()

    return () => {
      ativo = false
    }
  }, [])

  // ATUALIZA O MURAL PERIODICAMENTE
  useEffect(() => {
    let ativo = true

    const intervalo = setInterval(async () => {
      try {
        const dados = await buscarRecadosDaPlanilha()

        if (!ativo) return

        setScraps(
          dados.length > 0
            ? formatarRecados(dados)
            : starterScraps
        )
      } catch (error) {
        console.error('Erro ao atualizar o mural:', error)
      }
    }, 30000)

    return () => {
      ativo = false
      clearInterval(intervalo)
    }
  }, [])

  async function toggleMusic() {
    const audio = audioRef.current

    if (!audio) return

    if (!audio.paused) {
      audio.pause()
      setIsPlaying(false)
      return
    }

    try {
      await audio.play()
      setIsPlaying(true)
    } catch (error) {
      console.error('Erro ao reproduzir música:', error)
      setNotice('Não foi possível reproduzir a música. Confira o arquivo!')
    }
  }

  // ENVIA O RECADINHO PARA O GOOGLE SHEETS
  async function addScrap(event) {
    event.preventDefault()

    if (scrapEnviando) return

    if (!scrapName.trim() || !scrapMessage.trim()) {
      return setNotice('Preencha seu nome e seu recadinho!')
    }

    if (scrapName.trim().length > 120 || scrapMessage.trim().length > 1000) {
      return setNotice('Seu nome ou recado ultrapassou o limite permitido.')
    }

    setScrapEnviando(true)

    const dados = {
      tipo: 'recado',
      nome: scrapName.trim(),
      mensagem: scrapMessage.trim()
    }

    try {
      await fetch(URL_APPS_SCRIPT, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8'
        },
        body: JSON.stringify(dados)
      })

      setScrapName('')
      setScrapMessage('')

      setNotice('Recadinho enviado! Obrigada por deixar sua mensagem! 💗')

      const recados = await buscarRecadosDaPlanilha()
      const recadosFormatados = formatarRecados(recados)

      setScraps(
        recadosFormatados.length > 0
          ? recadosFormatados
          : starterScraps
      )

    } catch (error) {
      console.error('Erro ao enviar recado:', error)
      setNotice('Não foi possível atualizar o mural. Tente novamente.')
    } finally {
      setScrapEnviando(false)
    }
  }

  // ENVIAR CONFIRMAÇÃO PARA O GOOGLE SHEETS
  async function enviarConfirmacao(event) {
    event.preventDefault()

    if (rsvpEnviando) return

    if (!rsvpNome.trim()) {
      setRsvpMensagem('Por favor, informe seu nome completo.')
      return
    }

    // PERMITE SOMENTE 0 OU 1 ACOMPANHANTE
    if (
      rsvpPresenca === 'Sim' &&
      !['0', '1'].includes(rsvpAcompanhantes)
    ) {
      setRsvpMensagem(
        'Informe somente 0 ou 1 acompanhante.'
      )
      return
    }

    const quantidade = Number(rsvpAcompanhantes)

    if (
      rsvpPresenca === 'Sim' &&
      (!Number.isInteger(quantidade) || quantidade < 0 || quantidade > 1)
    ) {
      setRsvpMensagem(
        'Você pode levar no máximo 1 acompanhante.'
      )
      return
    }

    if (
      rsvpPresenca === 'Sim' &&
      quantidade === 1 &&
      !rsvpNomesAcompanhantes.trim()
    ) {
      setRsvpMensagem('Informe o nome do seu acompanhante.')
      return
    }

    setRsvpEnviando(true)
    setRsvpMensagem('Enviando sua confirmação...')

    const dados = {
      nome: rsvpNome.trim(),
      presenca: rsvpPresenca,
      acompanhantes: rsvpPresenca === 'Sim' ? quantidade : 0,
      nomesAcompanhantes: rsvpPresenca === 'Sim'
        ? rsvpNomesAcompanhantes.trim()
        : '',
      recado: rsvpRecado.trim()
    }

    try {
      await fetch(URL_APPS_SCRIPT, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8'
        },
        body: JSON.stringify(dados)
      })

      setRsvpMensagem(
        'Seu envio foi realizado! 💗 Obrigada por responder. A confirmação será conferida pela aniversariante!'
      )

      setRsvpNome('')
      setRsvpPresenca('Sim')
      setRsvpAcompanhantes('0')
      setRsvpNomesAcompanhantes('')
      setRsvpRecado('')

    } catch (error) {
      console.error('Erro ao enviar confirmação:', error)

      setRsvpMensagem(
        'Não foi possível enviar agora. Tente novamente em instantes.'
      )
    } finally {
      setRsvpEnviando(false)
    }
  }

  const navItems = [
    ['perfil', 'Meu perfil'],
    ['recados', 'Recados'],
    ['roupa', 'Que roupa usar?'],
    ['dj', 'Espaço DJ'],
    ['presentes', 'Presentes'],
    ['comunidades', 'Comunidades'],
  ]

  return (
    <div className="site-shell">

      <audio
        ref={audioRef}
        src="/musica/musica.mp3"
        preload="none"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
      />

      <div className="top-strip">
        <span>orkut</span>
        <span className="top-links">
          início&nbsp; | &nbsp;perfil&nbsp; | &nbsp;amigos&nbsp; | &nbsp;comunidades&nbsp; | &nbsp;ajuda
        </span>
      </div>

      <header className="header">
        <div className="logo" aria-label="Orkut">
          orkut<span>®</span>
        </div>

        <div className="search-area">
          <div className="search-row">
            <input
              aria-label="Pesquisar"
              placeholder="pesquisar pessoas, comunidades..."
            />

            <button
              onClick={() => setNotice('A busca do Orkut está em manutenção por motivos de nostalgia. 😅')}
            >
              buscar
            </button>
          </div>

          <div className="welcome">
            Bem-vindo(a), visitante! <a href="#confirmar">Entre na festa da Emilly</a>
          </div>
        </div>

        <div className="header-account">
          <a href="#confirmar">Criar conta</a><br />
          <a href="#confirmar">Entrar</a>
        </div>
      </header>

      <nav className="main-nav">
        {navItems.map(([id, label]) => (
          <button
            key={id}
            className={activeTab === id ? 'selected' : ''}
            onClick={() => {
              setActiveTab(id)

              document.getElementById(id)?.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
              })
            }}
          >
            {label}
          </button>
        ))}
      </nav>

      <main className="layout">

        {/* COLUNA ESQUERDA */}

        <aside className="left-column">

          <section className="box profile-box">
            <div className="box-title">perfil de Emilly</div>

            <img
              className="profile-photo"
              src="/emilly-perfil.webp"
              alt="Foto de perfil da Emilly"
            />

            <h2>Emilly</h2>

            <div className="online">
              <i /> online na contagem regressiva!
            </div>

            <p className="mood">
              Humor: <b>ANIVERSARIANTE!!!</b> 🎀
            </p>

            <p className="quote">
              “Oops!... I did it again. E dessa vez eu fiz 25!”
            </p>

            <div className="profile-links">
              <a href="#confirmar">✉ confirmar presença</a>
              <a href="#recados">✎ deixar recado</a>
            </div>
          </section>

          <section className="box">
            <div className="box-title">meu perfil</div>

            <ul className="side-links">
              {navItems.map(([id, label]) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={() => setActiveTab(id)}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section className="box communities-box" id="comunidades">
            <div className="box-title">
              minhas comunidades <a href="#comunidades">[mais]</a>
            </div>

            {communities.map(c => (
              <a
                className="community"
                href="#comunidades"
                key={c.name}
                onClick={() => setNotice(`Você entrou na comunidade "${c.name}"! (só na brincadeira 💜)`)}
              >
                <img src={c.image} alt="" />

                <span>
                  {c.name}
                  <small>{c.members} membros</small>
                </span>
              </a>
            ))}
          </section>

        </aside>

        {/* COLUNA CENTRAL */}

        <section className="center-column">

          {/* PERFIL E APRESENTAÇÃO */}

          <section className="box intro-box" id="perfil">
            <div className="box-title">Emilly</div>

            <div className="intro-content">

              <div className="profile-intro">

                <h1>
                  Emilly <span className="age">25 anos</span>
                </h1>

                <p className="location">
                  João Pessoa, Paraíba - Brasil
                </p>

                <div className="welcome-title">
                  ✧･ﾟ: *✧･ﾟ:* BEM-VINDOS AO MEU PERFIL *:･ﾟ✧*:･ﾟ✧
                </div>

                <p>
                  Oi, gente! Sejam bem-vindos ao meu orkut! 💗
                </p>

                <p>
                  Depois de 24 anos, algumas decisões questionáveis e muitas
                  histórias pra contar… <strong>ESTOU CHEGANDO AOS 25!</strong>
                </p>

                <p>
                  Sou apenas uma menina que ama música, festas, viagens,
                  boas companhias e transformar qualquer ocasião em história
                  pra contar.
                </p>

                <div className="profile-status">
                  <p>♥ <strong>Relacionamento sério:</strong> com a diversão.</p>
                  <p>♥ <strong>Status:</strong> ANIVERSARIANTE EM CRISE.</p>
                  <p>♥ <strong>Humor:</strong> esperando meus presentes.</p>
                  <p>♥ <strong>Recados:</strong> aceitando desde já!</p>
                </div>

                <p>
                  E como toda boa diva dos anos 2000, não poderia deixar essa
                  data passar sem uma comemoração digna de um depoimento no Orkut.
                </p>

                <div className="profile-invitation">
                  ♥ Você está sendo oficialmente intimado(a) a comparecer! ♥
                </div>

              </div>

              <div className="mini-stats">
                <b>recados</b>
                <strong>{scraps.length}</strong>
                <b>amigos</b>
                <strong>∞</strong>
                <b>fãs</b>
                <strong>25</strong>
              </div>

            </div>
          </section>

          {/* CONVITE */}

          <section className="box birthday-box">
            <div className="box-title">★ você está convidado(a)! ★</div>

            <div className="birthday-content">
              <div className="retro-sticker">
                SAVE<br />THE<br />DATE!
              </div>

              <div>
                <h2>Meu aniversário chegou!!!</h2>

                <p>
                  Prepare o look, aqueça a voz e venha comemorar comigo!
                </p>

                <div className="event-details">
                  <p>📅 <b>Data:</b> 02 de janeiro de 2027 (sábado)</p>
                  <p>🕡 <b>Horário:</b> 18h30</p>
                  <p>📍 <b>Local:</b> Parque das Águas</p>

                  <p className="address">
                    R. Maria Emília da Silva Torres, 195 – Gramame (Novo Geisel)
                  </p>

                  <p>💿 <b>Tema:</b> Anos 2000 / Pop Princess</p>
                </div>

                <a
                  className="map-link"
                  target="_blank"
                  rel="noreferrer"
                  href="https://www.google.com/maps/search/?api=1&query=Parque+das+%C3%81guas+R.+Maria+Em%C3%ADlia+da+Silva+Torres+195+Gramame+Jo%C3%A3o+Pessoa"
                >
                  ver endereço no mapa
                </a>
              </div>
            </div>

            <div className="rsvp-cta">
              <a href="#confirmar">EU VOU! confirmar presença &gt;&gt;</a>
            </div>
          </section>

          {/* MÚSICA */}

          <section className="box music-box">
            <div className="box-title">♫ trilha sonora do meu perfil</div>

            <div className="music-inner">
              <div className="cd">♫</div>

              <div className="music-copy">
                <b>Britney Spears - Oops!... I Did It Again</b>

                <small>
                  O hino oficial dessa festa! Aperte o play e entre no clima.
                </small>

                <button onClick={toggleMusic}>
                  {isPlaying ? '❚❚ pausar música' : '▶ ouvir Britney Spears'}
                </button>
              </div>
            </div>

            <small className="music-note">
              {isPlaying
                ? '♫ Tocando agora: Britney Spears!'
                : 'Aperte o play enquanto olha o convite!.'}
            </small>
          </section>

          {/* CONFIRMAÇÃO DE PRESENÇA - GOOGLE SHEETS */}

          <section className="box rsvp-box" id="confirmar">
            <div className="box-title">♡ confirme sua presença</div>

            <p className="section-intro">
              Não vai me deixar no vácuo, né? Confirma aqui pra eu saber que você vem! 💜
            </p>

            <form onSubmit={enviarConfirmacao} className="rsvp-form">

              <label htmlFor="rsvp-nome">
                Nome
              </label>

              <input
                id="rsvp-nome"
                type="text"
                value={rsvpNome}
                onChange={e => setRsvpNome(e.target.value)}
                placeholder="Digite seu nome completo"
                maxLength="120"
                required
              />

              <label htmlFor="rsvp-presenca">
                Você vai à festa?
              </label>

              <select
                id="rsvp-presenca"
                value={rsvpPresenca}
                onChange={e => {
                  setRsvpPresenca(e.target.value)

                  if (e.target.value === 'Não') {
                    setRsvpAcompanhantes('0')
                    setRsvpNomesAcompanhantes('')
                  }
                }}
              >
                <option value="Sim">Sim! Eu vou! 🎉</option>
                <option value="Não">Infelizmente não poderei ir.</option>
              </select>

              {rsvpPresenca === 'Sim' && (
                <>
                  <label htmlFor="rsvp-acompanhantes">
                    Quantos acompanhantes você levará?
                  </label>

                  <input
                    id="rsvp-acompanhantes"
                    type="number"
                    min="0"
                    max="1"
                    step="1"
                    value={rsvpAcompanhantes}
                    onChange={e => {
                      const valor = e.target.value

                      if (
                        valor === '' ||
                        valor === '0' ||
                        valor === '1'
                      ) {
                        setRsvpAcompanhantes(valor)
                        setRsvpMensagem('')
                      } else {
                        setRsvpMensagem(
                          'Você pode informar somente 0 ou 1 acompanhante.'
                        )
                      }
                    }}
                    onKeyDown={e => {
                      if (
                        ['-', '+', 'e', 'E', '.', ','].includes(e.key)
                      ) {
                        e.preventDefault()
                      }
                    }}
                    onBlur={() => {
                      if (rsvpAcompanhantes === '') {
                        setRsvpAcompanhantes('0')
                      }
                    }}
                    required
                  />

                  {rsvpAcompanhantes === '1' && (
                    <>
                      <label htmlFor="rsvp-nomes-acompanhantes">
                        Nome do acompanhante:
                      </label>

                      <textarea
                        id="rsvp-nomes-acompanhantes"
                        value={rsvpNomesAcompanhantes}
                        onChange={e => setRsvpNomesAcompanhantes(e.target.value)}
                        placeholder="Escreva o nome do seu acompanhante"
                        rows="3"
                        maxLength="500"
                        required
                      />
                    </>
                  )}
                </>
              )}

              <label htmlFor="rsvp-recado">
                Deixe um recadinho (opcional):
              </label>

              <textarea
                id="rsvp-recado"
                value={rsvpRecado}
                onChange={e => setRsvpRecado(e.target.value)}
                placeholder="Um recadinho para a aniversariante..."
                rows="3"
                maxLength="1000"
              />

              <button
                type="submit"
                disabled={rsvpEnviando}
              >
                {rsvpEnviando
                  ? 'enviando...'
                  : '♡ confirmar presença'}
              </button>

              {rsvpMensagem && (
                <p className="rsvp-message" role="status">
                  {rsvpMensagem}
                </p>
              )}

            </form>

            <div className="privacy-note">
              💗 Suas respostas serão enviadas para a planilha de confirmações da aniversariante!
            </div>
          </section>

          {/* SCRAPBOOK COMPARTILHADO */}

          <section className="box scrapbook-box" id="recados">
            <div className="box-title">✉ scrapbook - deixe seu recado!</div>

            <p className="section-intro">
              Deixe um depoimento, uma declaração ou só um “tô chegando”!
              Esse mural é nosso 💌
            </p>

            <form onSubmit={addScrap} className="scrap-form">

              <input
                value={scrapName}
                onChange={e => setScrapName(e.target.value)}
                placeholder="Seu nome"
                aria-label="Seu nome"
                maxLength="120"
                required
              />

              <textarea
                value={scrapMessage}
                onChange={e => setScrapMessage(e.target.value)}
                placeholder="Escreva seu recadinho aqui..."
                rows="3"
                aria-label="Seu recado"
                maxLength="1000"
                required
              />

              <button type="submit" disabled={scrapEnviando}>
                {scrapEnviando ? 'enviando...' : 'enviar recado'}
              </button>

            </form>

            {scrapCarregando && (
              <p>Carregando os recadinhos... 💗</p>
            )}

            <div className="scraps">
              {scraps.map((s, i) => (
                <article className="scrap" key={`${s.name}-${i}`}>

                  <div className="scrap-head">
                    <b>{s.name}</b>
                    <span>{s.date}</span>
                  </div>

                  <p>{s.message}</p>

                  <a
                    href="#recados"
                    onClick={() => setNotice(`Você mandou um beijo para ${s.name}! 💋`)}
                  >
                    responder / mandar beijo
                  </a>

                </article>
              ))}
            </div>
          </section>

          {/* DRESS CODE */}

          <section id="roupa" className="orkut-box dress-code">
            <h2>Que roupa usar? 👗</h2>

            <div className="dress-content">

              <p className="dress-highlight">
                ✨ DRESS CODE: ANOS 2000 ✨
              </p>

              <p>
                Prepare o look mais icônico dos anos 2000!
                Vale brilho, cintura baixa, jeans, minissaias,
                acessórios coloridos, óculos divertidos e muito pink!
              </p>

              <p>
                Entre no clima da época e venha curtir essa noite
                comigo! 💖
              </p>

              <p className="gallery-title">
                ★ INSPIRAÇÕES PARA O SEU LOOK ★
              </p>

              <p className="gallery-subtitle">
                Escolha sua inspiração e venha no mood dos anos 2000!
              </p>

              <div className="dress-gallery">
                <img src="/fotos-dress-code/look1.jpeg" alt="Inspiração de look anos 2000 1" />
                <img src="/fotos-dress-code/look2.jpeg" alt="Inspiração de look anos 2000 2" />
                <img src="/fotos-dress-code/look3.jpeg" alt="Inspiração de look anos 2000 3" />
                <img src="/fotos-dress-code/look4.jpeg" alt="Inspiração de look anos 2000 4" />
                <img src="/fotos-dress-code/look5.jpeg" alt="Inspiração de look anos 2000 5" />
                <img src="/fotos-dress-code/look6.jpeg" alt="Inspiração de look anos 2000 6" />
              </div>

              <p className="gallery-footer">
                Brilho, pink, jeans e muita atitude. Solte sua diva dos anos 2000!💿
              </p>

            </div>
          </section>

          {/* ESPAÇO DJ */}

          <section id="dj" className="orkut-box dj-space">
            <h2>🎧 Espaço DJ</h2>

            <div className="dj-content">

              <p className="dj-highlight">
                A trilha sonora da nossa viagem aos anos 2000!
              </p>

              <p>
                Prepare-se para cantar, dançar e relembrar os maiores
                hits dessa época. 💿
              </p>

              <a
                href="https://open.spotify.com/playlist/0yDq9pkxvaQzsJBZVVLJ8X?si=19WS1MHPTTOt8QmYDkyZ9Q&utm_source=copy-link&pi=n36amg8XQDyK3&pt=bbf7f51702731151f4de13ad8c3cf7e0"
                rel="noopener noreferrer"
                className="spotify-button"
              >
                Vem montar a playlist comigo!🎵
              </a>

            </div>
          </section>

          {/* PRESENTES */}

          <section className="box presentes-box" id="presentes">
            <div className="box-title">
              algumas sugestões de presentes ♡
            </div>

            <div className="presentes-content">

              <div className="presentes-intro">

                <p>╭══ஓ๑♡๑ஓ══╮</p>
                <p>🎀 RECADINHO IMPORTANTE 🎀</p>
                <p>╰══ஓ๑♡๑ஓ══╯</p>

                <p>
                  Oi, genteee! 💗 Algumas pessoas já estão me perguntando
                  sobre presentes, então resolvi deixar aqui algumas ideias
                  para ajudar. Por mais que eu não seja muito fã dessa ideia
                  de lista, sintam-se totalmente à vontade para escolher o
                  que quiserem. O carinho de vocês já é muito especial! ♡
                </p>

              </div>

              <div className="presentes-lista">

                <h3>♡ Algumas ideias:</h3>

                <ul>

                  <li>
                    <strong>Perfumes:</strong> Gosto de fragrâncias femininas,
                    elegantes e marcantes, com notas florais suaves e
                    equilibradas, sem serem muito adocicadas ou excessivamente
                    florais.
                  </li>

                  <li>
                    <strong>Bolsas e carteiras.</strong>
                  </li>

                  <li>
                    <strong>Acessórios:</strong> especialmente dourados.
                  </li>

                  <li>
                    <strong>Roupas:</strong> blusinhas, croppeds e peças que
                    tenham a minha cara.
                  </li>

                  <li>
                    <strong>Óculos de sol.</strong>
                  </li>

                </ul>

                <div className="gift-brands">

                  <h4>♡ MARCAS QUE EU AMO E ACEITO DE BOM GRADO</h4>

                  <p>
                    <em>(A humildade ficou em casa!)</em>
                  </p>

                  <div className="brand-list">
                    <span>♡ Hermès</span>
                    <span>♡ Chanel</span>
                    <span>♡ Dior</span>
                    <span>♡ Louis Vuitton</span>
                    <span>♡ Prada</span>
                    <span>♡ Gucci</span>
                    <span>♡ Cartier</span>
                    <span>♡ Tiffany & Co.</span>
                    <span>♡ Rolex</span>
                    <span>♡ Van Cleef & Arpels</span>
                    <span>♡ Bvlgari</span>
                    <span>♡ Yves Saint Laurent</span>
                  </div>

                  <p className="gift-joke">
                    Aceito também um apartamento em Paris, uma bolsa Birkin,
                    um jatinho particular ou uma transferência bancária com
                    muitos zeros. Não precisa se limitar! KKKKKKKK
                  </p>

                </div>

              </div>

              <div className="tamanhos-box">

                <h3>♡ Para quem gosta de saber os tamanhos:</h3>

                <p>Calçados: <strong>36</strong></p>
                <p>Roupas: <strong>38</strong></p>
                <p>Blusas, camisas e croppeds: <strong>P ou M</strong></p>

              </div>

              <div className="presentes-final">
                É só para quem estava sem ideias, viu?
                Não se sintam na obrigação! O que vier de coração
                será recebido com muito carinho. ♡
              </div>

            </div>
          </section>

        </section>

        {/* COLUNA DIREITA */}

        <aside className="right-column">

          <section className="box">
            <div className="box-title">contagem regressiva</div>
            <Countdown />
          </section>

          <section className="box">

            <div className="box-title">lembrete importante</div>

            <p className="right-note">
              ღ NÃO ESQUECE, HEIN?!
            </p>

            <ul className="reminders">
              <li>♥ Confirmar presença!</li>
              <li>♥ Separar o look anos 2000.</li>
              <li>♥ Trazer sua bebida alcoólica favorita! 🍸</li>
              <li>♥ Carregar o celular (teremos muitas fotos!).</li>
              <li>♥ Chegar com disposição para a bagunça!</li>
              <li>♥ Não esquecer de dar um abraço na aniversariante!</li>
            </ul>

            <div className="sparkle">
              ✿ ✧ ★ ✧ ✿
            </div>

          </section>

          <section className="box">

            <div className="box-title">sobre a festa</div>

            <div className="right-note">

              <p>｡･::･ﾟ★,｡･::･ﾟ☆</p>
              <p>♥ SOBRE A FESTA ♥</p>

              <p>
                A comida e os bons drinks ficam por conta da aniversariante! 🥂
                Vou preparar algumas opções de bebidas e comidinhas para
                curtirmos a noite juntos. Mas, se você tiver uma bebida
                alcoólica favorita ou quiser algo especial, fique à vontade
                para trazer a sua! ♥ O importante é não faltar animação,
                boas companhias e histórias para contar no dia seguinte!
                ღ Espero vocês! ღ
              </p>

            </div>

            <div className="badge-2000">
              100% anos 2000
            </div>

          </section>

        </aside>

      </main>

      <footer>
        orkut © 2008-2027 · feito com ♥ para a festa da Emilly ·
        <a href="#perfil"> voltar ao topo</a>
      </footer>

      {notice && (
        <div className="notice">
          <span>{notice}</span>
          <button onClick={() => setNotice('')} aria-label="Fechar aviso">
            ×
          </button>
        </div>
      )}

    </div>
  )
}

function Countdown() {
  const target = new Date('2027-01-02T18:30:00-03:00').getTime()
  const [now, setNow] = useState(Date.now())

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)

    return () => clearInterval(id)
  }, [])

  const distance = Math.max(0, target - now)

  const days = Math.floor(distance / 86400000)
  const hours = Math.floor((distance % 86400000) / 3600000)
  const minutes = Math.floor((distance % 3600000) / 60000)
  const seconds = Math.floor((distance % 60000) / 1000)

  return (
    <div className="countdown">

      <strong>{days}</strong>
      <span>dias</span>

      <div>
        {String(hours).padStart(2, '0')}:
        {String(minutes).padStart(2, '0')}:
        {String(seconds).padStart(2, '0')}
      </div>

      <small>para a festa!</small>

    </div>
  )
}

export default App
