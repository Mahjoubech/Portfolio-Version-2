import { onMounted, ref } from 'vue'   
import * as THREE from 'three'
import { gsap } from 'gsap'

export default {
  setup() {
    const canvas = ref(null)

    onMounted(() => {
      if (!canvas.value) return

      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000)
      camera.position.z = 5

      const renderer = new THREE.WebGLRenderer({ canvas: canvas.value, antialias: true })
      renderer.setSize(window.innerWidth, window.innerHeight)

      const geometry = new THREE.BoxGeometry()
      const material = new THREE.MeshStandardMaterial({ color: 0x00ffff })
      const cube = new THREE.Mesh(geometry, material)
      scene.add(cube)

      const light = new THREE.DirectionalLight(0xffffff, 1)
      light.position.set(5,5,5)
      scene.add(light)

      gsap.to(cube.rotation, { y: Math.PI*2, duration:10, repeat:-1, ease:'linear' })

      window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight
        camera.updateProjectionMatrix()
        renderer.setSize(window.innerWidth, window.innerHeight)
      })

      const animate = () => {
        requestAnimationFrame(animate)
        renderer.render(scene, camera)
      }
      animate()
    })

    return () => (
      <div class="relative w-full h-screen">
        <canvas ref={canvas} class="w-full h-full"/>
        <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
          <h1 class="text-5xl font-bold text-white">Welcome to My JSX Portfolio</h1>
        </div>
      </div>
    )
  }
}
