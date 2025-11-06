const canvas = document.getElementById('confetti')
const ctx = canvas.getContext('2d')
let W = (canvas.width = window.innerWidth)
let H = (canvas.height = window.innerHeight)

window.addEventListener('resize', () => {
	W = canvas.width = window.innerWidth
	H = canvas.height = window.innerHeight
})

function rand(min, max) {
	return Math.random() * (max - min) + min
}

class Piece {
	constructor() {
		this.x = rand(0, W)
		this.y = rand(-H, 0)
		this.size = rand(6, 14)
		this.speed = rand(1, 4)
		this.angle = rand(0, Math.PI * 2)
		this.spin = rand(-0.1, 0.1)
		this.color = `hsl(${~~rand(190, 320)},80%,60%)`
	}
	update() {
		this.y += this.speed
		this.x += Math.sin(this.angle) * 1.5
		this.angle += this.spin
		if (this.y > H + 20) {
			this.y = rand(-200, -10)
			this.x = rand(0, W)
		}
	}
	draw() {
		ctx.save()
		ctx.translate(this.x, this.y)
		ctx.rotate(this.angle)
		ctx.fillStyle = this.color
		ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size * 0.6)
		ctx.restore()
	}
}

let pieces = Array.from({ length: 80 }, () => new Piece())
let confActive = true

function loop() {
	ctx.clearRect(0, 0, W, H)
	if (confActive) {
		for (let p of pieces) {
			p.update()
			p.draw()
		}
	}
	requestAnimationFrame(loop)
}
loop()

document.getElementById('toggleConf').addEventListener('click', () => {
	confActive = !confActive
	document.getElementById('toggleConf').textContent = confActive
		? 'Откл/Вкл конфетти'
		: 'Конфетти выключено'
})

const modal = document.getElementById('modal')
document.getElementById('openGift').addEventListener('click', () => {
	modal.classList.add('open')
})
document.getElementById('closeModal').addEventListener('click', () => {
	modal.classList.remove('open')
})

document.getElementById('sendConf').addEventListener('click', () => {
	for (let i = 0; i < 80; i++) {
		pieces[i] = new Piece()
		pieces[i].y = rand(-10, H / 3)
		pieces[i].x = rand(W / 4, (3 * W) / 4)
	}
	confActive = true
	modal.classList.remove('open')
})

function downloadPNG() {
	const card = document.querySelector('.card')
	const c = document.createElement('canvas')
	c.width = 1200
	c.height = 675
	const cctx = c.getContext('2d')

	const g = cctx.createLinearGradient(0, 0, c.width, c.height)
	g.addColorStop(0, '#7c3aed')
	g.addColorStop(1, '#06b6d4')
	cctx.fillStyle = g
	cctx.fillRect(0, 0, c.width, c.height)

	cctx.fillStyle = 'rgba(255,255,255,0.95)'
	cctx.font = '54px "Playfair Display", serif'
	cctx.fillText('С днём рождения, Аруна!', 60, 160)
	cctx.font = '28px Inter, sans-serif'
	cctx.fillText('24 года — будь счастлива, вдохновляй и создавай!', 60, 220)

	const link = document.createElement('a')
	link.download = 'aruna-happy-bday.png'
	link.href = c.toDataURL('image/png')
	link.click()
}
document.getElementById('downloadBtn').addEventListener('click', e => {
	e.preventDefault()
	downloadPNG()
})

document.getElementById('messageBtn').addEventListener('click', () => {
	const note = prompt('Напишите короткое поздравление для Аруны:')
	if (note && note.trim()) {
		alert(
			'Ваше сообщение сохранено локально. Скопируйте и отправьте Аруне: \n\n"' +
				note +
				'"'
		)
	}
})
;(function addSparklers() {
	const el = document.querySelector('.card')
	for (let i = 0; i < 6; i++) {
		const s = document.createElement('div')
		s.className = 'sparkle'
		s.style.left = Math.random() * 80 + '%'
		s.style.top = Math.random() * 80 + '%'
		s.style.animationDelay = Math.random() * 1.2 + 's'
		s.style.width = 6 + Math.random() * 12 + 'px'
		s.style.height = s.style.width
		el.appendChild(s)
	}
})()
