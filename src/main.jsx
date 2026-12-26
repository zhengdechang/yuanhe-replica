import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Bell, CircleHelp, KeyRound, Moon, Sun, X } from 'lucide-react'
import './styles.css'

const notices = [
  { title: '购买与售后公告', body: '如需购买服务或处理售后问题，请联系您的专属服务人员。' },
  { title: '安全提醒', body: '请妥善保管账号与密码，不要将授权信息分享给他人。' },
]

function Modal({ title, children, onClose }) {
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section className="modal" role="dialog" aria-modal="true" aria-label={title} onMouseDown={(event) => event.stopPropagation()}>
        <div className="modal-heading"><h2>{title}</h2><button className="icon-button" aria-label="关闭" onClick={onClose}><X size={17} /></button></div>
        <div className="modal-content">{children}</div>
      </section>
    </div>
  )
}

function App() {
  const [mode, setMode] = useState('login')
  const [dark, setDark] = useState(false)
  const [modal, setModal] = useState(null)
  const [toast, setToast] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [credentials, setCredentials] = useState({ user: '', password: '' })

  const notify = (message) => {
    setToast(message)
    window.setTimeout(() => setToast(''), 2600)
  }

  const updateField = (field) => (event) => setCredentials({ ...credentials, [field]: event.target.value })

  const submit = (event) => {
    event.preventDefault()
    if (!credentials.user || !credentials.password) {
      notify('请输入用户名和密码')
      return
    }
    notify(mode === 'login' ? '演示环境暂未连接服务器' : '注册演示已提交')
  }

  return (
    <div className={`app ${dark ? 'dark' : ''}`}>
      <header className="topbar">
        <div className="brand"><img src="/star.png" alt="" /><span>元核</span></div>
        <nav className="actions" aria-label="服务">
          <button onClick={() => setModal('news')}><Bell size={16} /><span>系统公告</span></button>
          <button onClick={() => setModal('help')}><CircleHelp size={17} /><span>使用帮助</span></button>
          <button className="theme-toggle" aria-label="切换主题" onClick={() => setDark(!dark)}>{dark ? <Sun size={17} /> : <Moon size={17} />}</button>
        </nav>
      </header>

      <main className="main">
        <div className="art-wrap"><img className="art" src="/glass.webp" alt="元核玻璃星形图案" /></div>
        <section className="auth-panel" aria-label="工作台账号">
          {mode === 'login' ? (
            <>
              <h1>登录工作台</h1>
              <p className="intro">还没有账号？ <button className="text-link" onClick={() => setMode('register')}>立即注册</button></p>
              <form onSubmit={submit}>
                <div className="field"><label htmlFor="login-user">用户名</label><input id="login-user" value={credentials.user} onChange={updateField('user')} placeholder="请输入用户名" autoComplete="username" /></div>
                <div className="field"><div className="label-row"><label htmlFor="login-password">密码</label><button type="button" className="muted-link" onClick={() => setModal('forgot')}>忘记密码？</button></div><div className="password-wrap"><input id="login-password" type={showPassword ? 'text' : 'password'} value={credentials.password} onChange={updateField('password')} placeholder="请输入密码" autoComplete="current-password" /><button type="button" className="eye" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? '隐藏密码' : '显示密码'}>{showPassword ? '隐藏' : '显示'}</button></div></div>
                <button className="submit" type="submit">登录</button>
              </form>
              <button className="activation" onClick={() => setModal('activation')}><KeyRound size={15} />账号激活与续期</button>
            </>
          ) : (
            <>
              <h1>注册账号</h1>
              <p className="intro">已有账号？ <button className="text-link" onClick={() => setMode('login')}>返回登录</button></p>
              <form onSubmit={submit}>
                <div className="field"><label htmlFor="register-user">设置用户名</label><input id="register-user" value={credentials.user} onChange={updateField('user')} placeholder="2–32 位英文字母、数字或 ._-" autoComplete="username" /></div>
                <div className="field"><label htmlFor="register-password">设置密码</label><div className="password-wrap"><input id="register-password" type={showPassword ? 'text' : 'password'} value={credentials.password} onChange={updateField('password')} placeholder="8–256 个字符" autoComplete="new-password" /><button type="button" className="eye" onClick={() => setShowPassword(!showPassword)} aria-label="切换密码可见性">{showPassword ? '隐藏' : '显示'}</button></div><small>密码至少包含 8 个字符</small></div>
                <button className="submit" type="submit">注册并继续</button>
              </form>
              <button className="activation" onClick={() => setMode('login')}>返回登录</button>
            </>
          )}
        </section>
      </main>
      <footer className="version">v5.9.89 <span aria-hidden="true">↻</span></footer>
      {toast && <div className="toast" role="status">{toast}<button onClick={() => setToast('')} aria-label="关闭提示"><X size={14} /></button></div>}
      {modal === 'news' && <Modal title="系统公告" onClose={() => setModal(null)}><div className="notice-list">{notices.map((item) => <article className="notice" key={item.title}><h3>{item.title}</h3><p>{item.body}</p></article>)}</div><button className="modal-primary" onClick={() => setModal(null)}>知道了</button></Modal>}
      {modal === 'help' && <Modal title="使用帮助" onClose={() => setModal(null)}><div className="help-copy"><h3>登录元核</h3><p>输入账号与密码即可进入工作台。没有账号时可以先注册，注册后再激活服务。</p><h3>激活与续期</h3><p>在登录页点击“账号激活与续期”，按页面提示填写激活码即可。</p></div><button className="modal-primary" onClick={() => setModal(null)}>知道了</button></Modal>}
      {modal === 'forgot' && <Modal title="忘记密码？" onClose={() => setModal(null)}><p className="modal-text">请联系管理员进行密码重置。为了保护账号安全，暂不支持通过邮件自动找回。</p><button className="modal-primary" onClick={() => setModal(null)}>知道了</button></Modal>}
      {modal === 'activation' && <Modal title="账号激活与续期" onClose={() => setModal(null)}><p className="modal-text">激活码由服务方提供。登录后也可以在工作台中查看当前服务状态。</p><label className="modal-label" htmlFor="activation-code">激活码</label><input className="modal-input" id="activation-code" placeholder="请输入激活码" /><button className="modal-primary" onClick={() => { setModal(null); notify('激活码已提交') }}>确认激活或续期</button></Modal>}
    </div>
  )
}

createRoot(document.getElementById('root')).render(<App />)
