import { useEffect, useState } from 'react'

const communities = [
  { name: 'Britney Spears', members: '1.284.091', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Britney_Spears_2009.jpg?width=100' },
  { name: 'Avril Lavigne', members: '843.210', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Avril_Lavigne_2011.jpg?width=100' },
  { name: 'Beyoncé', members: '972.450', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Beyonc%C3%A9_Knowles_2007.jpg?width=100' },
  { name: 'RBD', members: '650.320', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/RBD_in_2006.jpg?width=100' },
  { name: 'Eu amo os anos 2000', members: '328.119', image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=100&h=100&fit=crop' },
  { name: 'Só quem viveu sabe', members: '214.006', image: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=100&h=100&fit=crop' },
  { name: 'Fãs da Adele', members: '185.402', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Adele_2016.jpg?width=100' },
]

const starterScraps = [
  { name: 'Sua melhor amiga 💗', message: 'Amigaaaa, já estou contando os dias! Vai ser TUDO! 🦋', date: '01/12/2026' },
  { name: 'Orkut', message: 'Este espaço está reservado para deixar um recadinho especial para a Emilly!', date: '01/12/2026' },
]

function App() {
  const [scraps, setScraps] = useState(() => JSON.parse(localStorage.getItem('emilly-scraps') || 'null') || starterScraps)
  const [guests, setGuests] = useState(() => JSON.parse(localStorage.getItem('emilly-guests') || '[]'))
  const [guestName, setGuestName] = useState('')
  const [guestCount, setGuestCount] = useState('1')
  const [scrapName, setScrapName] = useState('')
  const [scrapMessage, setScrapMessage] = useState('')
  const [notice, setNotice] = useState('')
  const [musicOpen, setMusicOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('perfil')
  const [showAllGuests, setShowAllGuests] = useState(false)

  useEffect(() => localStorage.setItem('emilly-scraps', JSON.stringify(scraps)), [scraps])
  useEffect(() => localStorage.setItem('emilly-guests', JSON.stringify(guests)), [guests])

  function confirmPresence(event) {
    event.preventDefault()
    const cleanName = guestName.trim()
    if (!cleanName) return setNotice('Escreva seu nome para confirmar :)')
    if (guests.some(g => g.name.toLowerCase() === cleanName.toLowerCase())) {
      return setNotice('Esse nome já está na lista. Obrigada por confirmar! 💜')
    }
    setGuests([{ name: cleanName, people: Number(guestCount), time: new Date().toLocaleDateString('pt-BR') }, ...guests])
    setGuestName('')
    setGuestCount('1')
    setNotice('Aêêê! Sua presença foi anotada. Te espero lá! 💖')
  }

  function addScrap(event) {
    event.preventDefault()
    if (!scrapName.trim() || !scrapMessage.trim()) return setNotice('Preencha seu nome e seu recadinho!')
    setScraps([{ name: scrapName.trim(), message: scrapMessage.trim(), date: new Date().toLocaleDateString('pt-BR') }, ...scraps])
    setScrapName('')
    setScrapMessage('')
    setNotice('Recadinho deixado com sucesso! ✨')
  }

  const totalPeople = guests.reduce((sum, guest) => sum + guest.people, 0)
  const navItems = [
    ['perfil', 'Meu perfil'], ['recados', 'Recados'], ['fotos', 'Fotos'], ['videos', 'Vídeos'],
    ['amigos', 'Amigos'], ['comunidades', 'Comunidades'],
  ]

  return (
    <div className="site-shell">
      <div className="top-strip">
        <span>orkut</span>
        <span className="top-links">início&nbsp; | &nbsp;perfil&nbsp; | &nbsp;amigos&nbsp; | &nbsp;comunidades&nbsp; | &nbsp;ajuda</span>
      </div>
      <header className="header">
        <div className="logo" aria-label="Orkut">orkut<span>®</span></div>
        <div className="search-area">
          <div className="search-row"><input aria-label="Pesquisar" placeholder="pesquisar pessoas, comunidades..." /><button onClick={() => setNotice('A busca do Orkut está em manutenção por motivos de nostalgia. 😅')}>buscar</button></div>
          <div className="welcome">Bem-vindo(a), visitante! <a href="#confirmar">Entre na festa da Emilly</a></div>
        </div>
        <div className="header-account"><a href="#confirmar">Criar conta</a><br /><a href="#confirmar">Entrar</a></div>
      </header>

      <nav className="main-nav">
        {navItems.map(([id, label]) => <button key={id} className={activeTab === id ? 'selected' : ''} onClick={() => { setActiveTab(id); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }}>{label}</button>)}
      </nav>

      <main className="layout">
        <aside className="left-column">
          <section className="box profile-box">
            <div className="box-title">perfil de Emilly</div>
            <img className="profile-photo" src="/emilly-perfil.webp" alt="Foto de perfil da Emilly" />
            <h2>Emilly</h2>
            <div className="online"><i /> online na contagem regressiva!</div>
            <p className="mood">Humor: <b>ANIVERSARIANTE!!!</b> 🎀</p>
            <p className="quote">“Oops!... I did it again. E dessa vez eu fiz 25!”</p>
            <div className="profile-links"><a href="#confirmar">✉ confirmar presença</a><a href="#recados">✎ deixar recado</a></div>
          </section>
          <section className="box">
            <div className="box-title">meu perfil</div>
            <ul className="side-links">
              {navItems.map(([id, label]) => <li key={id}><a href={`#${id}`} onClick={() => setActiveTab(id)}>{label}</a></li>)}
            </ul>
          </section>
          <section className="box communities-box" id="comunidades">
            <div className="box-title">minhas comunidades <a href="#comunidades">[mais]</a></div>
            {communities.map(c => <a className="community" href="#comunidades" key={c.name} onClick={() => setNotice(`Você entrou na comunidade "${c.name}"! (só na brincadeira 💜)`)}><img src={c.image} alt="" /><span>{c.name}<small>{c.members} membros</small></span></a>)}
          </section>
        </aside>

        <section className="center-column">
          <section className="box intro-box" id="perfil">
            <div className="box-title">Emilly</div>
            <div className="intro-content">
              <div>
                <h1>Emilly <span className="age">25 anos</span></h1>
                <p className="location">João Pessoa, Paraíba - Brasil</p>
                <p>Solteira de compromisso com a diversão 😎</p>
                <p><b>Quem sou eu:</b> Uma menina que ama música, boas companhias, viajar, dar risada e colecionar momentos. E agora quero comemorar mais um ciclo com vocês!</p>
                <p><b>O que espero:</b> muita dança, fotos, abraços e histórias pra lembrar.</p>
                <p className="orkut-status">❤️ 100% feliz &nbsp; ✨ vivendo a minha era pop</p>
              </div>
              <div className="mini-stats"><b>recados</b><strong>{scraps.length}</strong><b>amigos</b><strong>∞</strong><b>fãs</b><strong>25</strong></div>
            </div>
          </section>

          <section className="box birthday-box">
            <div className="box-title">★ você está convidado(a)! ★</div>
            <div className="birthday-content">
              <div className="retro-sticker">SAVE<br />THE<br />DATE!</div>
              <div>
                <h2>Meu aniversário chegou!!!</h2>
                <p>Prepare o look, aqueça a voz e venha comemorar comigo!</p>
                <div className="event-details">
                  <p>📅 <b>Data:</b> 02 de janeiro de 2027 (sábado)</p>
                  <p>🕡 <b>Horário:</b> 18h30</p>
                  <p>📍 <b>Local:</b> Parque das Águas</p>
                  <p className="address">R. Maria Emília da Silva Torres, 195 – Gramame (Novo Geisel)</p>
                  <p>💿 <b>Tema:</b> Anos 2000 / Pop Princess</p>
                </div>
                <a className="map-link" target="_blank" rel="noreferrer" href="https://www.google.com/maps/search/?api=1&query=Parque+das+%C3%81guas+R.+Maria+Em%C3%ADlia+da+Silva+Torres+195+Gramame+Jo%C3%A3o+Pessoa">ver endereço no mapa</a>
              </div>
            </div>
            <div className="rsvp-cta"><a href="#confirmar">EU VOU! confirmar presença &gt;&gt;</a></div>
          </section>

          <section className="box music-box">
            <div className="box-title">♫ trilha sonora do meu perfil</div>
            <div className="music-inner">
              <div className="cd">♫</div>
              <div className="music-copy"><b>Britney Spears - Oops!... I Did It Again</b><small>O hino oficial dessa festa! Aperte o play e entre no clima.</small>
                <button onClick={() => window.open('https://www.youtube.com/watch?v=CduA0TULnow','_blank')}
>
       ▶ ouvir Britney Spears
       </button>
              </div>
            </div>
            {musicOpen && <div className="video-wrap"><iframe title="Britney Spears - Oops I Did It Again" src="https://www.youtube.com/watch?v=CduA0TULnow" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /></div>}
            <small className="music-note">A reprodução começa quando você clicar.</small>
          </section>

          <section className="box rsvp-box" id="confirmar">
            <div className="box-title">♡ confirme sua presença</div>
            <p className="section-intro">Não vai me deixar no vácuo, né? Confirma aqui pra eu saber que você vem! 💜</p>
            <form onSubmit={confirmPresence} className="retro-form">
              <label>Seu nome: <input value={guestName} onChange={e => setGuestName(e.target.value)} placeholder="Como podemos te chamar?" /></label>
              <label>Quantas pessoas? <select value={guestCount} onChange={e => setGuestCount(e.target.value)}><option value="1">Só eu</option><option value="2">2 pessoas</option><option value="3">3 pessoas</option><option value="4">4 pessoas</option><option value="5">5 pessoas</option></select></label>
              <button type="submit">confirmar presença!</button>
            </form>
            {notice && <div className="notice">{notice}</div>}
            <div className="guest-summary"><b>Já temos {totalPeople} pessoa(s) confirmada(s)!</b><span>{guests.length} confirmação(ões)</span></div>
            <div className="guest-list">
              {(showAllGuests ? guests : guests.slice(0, 5)).length === 0 ? <p className="empty-list">Seja o primeiro a confirmar presença! ✨</p> : (showAllGuests ? guests : guests.slice(0, 5)).map((g, i) => <div className="guest-row" key={`${g.name}-${i}`}><span className="guest-avatar">{g.name.charAt(0).toUpperCase()}</span><span><b>{g.name}</b><small>{g.people} pessoa(s) · {g.time}</small></span><em>vai! ♥</em></div>)}
            </div>
            {guests.length > 5 && <button className="text-button" onClick={() => setShowAllGuests(!showAllGuests)}>{showAllGuests ? 'mostrar menos' : 'ver todos os convidados'}</button>}
            <p className="privacy-note">Aviso: nesta primeira versão, as confirmações ficam salvas neste navegador. Para todos os convidados verem a mesma lista online, será necessário conectar um banco de dados (ex.: Supabase).</p>
          </section>

          <section className="box scrapbook-box" id="recados">
            <div className="box-title">✉ scrapbook - deixe seu recado!</div>
            <p className="section-intro">Deixe um depoimento, uma declaração ou só um “tô chegando”! Esse mural é nosso 💌</p>
            <form onSubmit={addScrap} className="scrap-form">
              <input value={scrapName} onChange={e => setScrapName(e.target.value)} placeholder="Seu nome" aria-label="Seu nome" />
              <textarea value={scrapMessage} onChange={e => setScrapMessage(e.target.value)} placeholder="Escreva seu recadinho aqui..." rows="3" aria-label="Seu recado" />
              <button type="submit">enviar recado</button>
            </form>
            <div className="scraps">
              {scraps.map((s, i) => <article className="scrap" key={`${s.name}-${i}`}><div className="scrap-head"><b>{s.name}</b><span>{s.date}</span></div><p>{s.message}</p><a href="#recados" onClick={() => setNotice(`Você mandou um beijo para ${s.name}! 💋`)}>responder / mandar beijo</a></article>)}
            </div>
          </section>
        </section>

        <aside className="right-column">
          <section className="box">
            <div className="box-title">contagem regressiva</div>
            <Countdown />
          </section>
          <section className="box">
            <div className="box-title">lembrete importante</div>
            <p className="right-note">Não esquece:</p>
            <ul className="reminders"><li>chamar as amigas</li><li>carregar o celular</li><li>preparar o passinho</li><li>chegar com energia!</li></ul>
            <div className="sparkle">✿ ✧ ★ ✧ ✿</div>
          </section>
          <section className="box">
            <div className="box-title">sobre a festa</div>
            <p className="right-note">Uma noite pra celebrar a vida, a amizade e os hits que nunca saem da nossa cabeça.</p>
            <div className="badge-2000">100% anos 2000</div>
          </section>
          <section className="box">
            <div className="box-title">convide alguém!</div>
            <p className="right-note">Compartilhe o convite com quem não pode ficar de fora.</p>
            <button className="share-button" onClick={() => { const url = window.location.href; navigator.clipboard?.writeText(url); setNotice('Link do convite copiado! Compartilhe com seus amigos 💜') }}>copiar link do convite</button>
          </section>
        </aside>
      </main>
      <footer>orkut © 2008-2027 · feito com ♥ para a festa da Emilly · <a href="#perfil">voltar ao topo</a></footer>
    </div>
  )
}

function Countdown() {
  const target = new Date('2027-01-02T18:30:00-03:00').getTime()
  const [now, setNow] = useState(Date.now())
  useEffect(() => { const id = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(id) }, [])
  const distance = Math.max(0, target - now)
  const days = Math.floor(distance / 86400000)
  const hours = Math.floor((distance % 86400000) / 3600000)
  const minutes = Math.floor((distance % 3600000) / 60000)
  const seconds = Math.floor((distance % 60000) / 1000)
  return <div className="countdown"><strong>{days}</strong><span>dias</span><div>{String(hours).padStart(2, '0')}:{String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}</div><small>para a festa!</small></div>
}

export default App
