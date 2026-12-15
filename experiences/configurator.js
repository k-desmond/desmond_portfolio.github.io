// Both scenes use the original Verge3D exports and Puzzles button IDs.
(() => {
  'use strict'
  const jeep = document.body.dataset.model === 'jeep'
  const fr = new URLSearchParams(location.search).get('lang') === 'fr'
  const labels = {
    Paint:'Peinture',Doors:'Portières','Blue paint':'Peinture bleue','Black paint':'Peinture noire','Red paint':'Peinture rouge',
    'Orange paint':'Peinture orange','Left door':'Portière gauche','Right door':'Portière droite','Drill head':'Tête de perceuse',
    'Black chuck':'Mandrin noir','Steel chuck':'Mandrin en acier','Engine with sound':'Moteur avec son','Motor with sound':'Moteur avec son',
    'Reset view':'Réinitialiser la vue','Drag to orbit · Pinch to zoom':'Glissez pour pivoter · Pincez pour zoomer',
    'Drag to orbit · Scroll to zoom':'Glissez pour pivoter · Molette pour zoomer'
  }
  const local = name => fr ? labels[name] || name : name
  const scene = jeep ? './Jeep_webapp.glb' : './Drill_app.glb'
  const loading = document.getElementById('loading')
  const progress = loading.querySelector('progress')
  const retry = loading.querySelector('button')
  const stage = document.getElementById('stage')
  if(fr){
    document.documentElement.lang='fr'
    document.title=jeep?'Configurateur Jeep':'Configurateur de perceuse'
    stage.setAttribute('aria-label',jeep?'Jeep interactive':'Perceuse interactive')
    retry.textContent='Réessayer'
    progress.setAttribute('aria-label','Chargement')
    loading.querySelector('p').textContent='Chargement du modèle 3D'
  }
  const dock = document.createElement('div')
  dock.id = 'dock'
  dock.hidden = true
  document.body.append(dock)
  retry.addEventListener('click', () => location.reload())

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && window.parent !== window)
      window.parent.postMessage({ type: 'desmond-portfolio:close' }, location.origin)
  })

  let stalled
  let failed = false

  function fail(error) {
    if (failed) return
    failed = true
    clearTimeout(stalled)
    console.error('Unable to load the 3D viewer', error)
    dock.hidden = true
    stage.hidden = true
    loading.hidden = false
    progress.hidden = true
    retry.hidden = false
    loading.querySelector('p').textContent = fr?'Impossible d’ouvrir le modèle. Vérifiez votre connexion et la prise en charge de WebGL.':'This model couldn’t open. Check your connection and WebGL support.'
  }

  function report(value) {
    if (failed) return
    if (Number.isFinite(value)) progress.value = Math.min(100, value)
    clearTimeout(stalled)
    stalled = setTimeout(() => fail('Loading timed out'), 90000)
  }

  const door = 'M3 18v-7l6-7h10a1 1 0 0 1 1 1v14H4a1 1 0 0 1-1-1Zm0-7h17m-5 3h2'
  const icons = {
    left: door,
    right: door,
    power: 'M12 2v9M6.7 5.4a9 9 0 1 0 10.6 0',
    sleeve: 'M2 11l5-2v6l-5-2zM7 9l3-3h11v12H10l-3-3M11 6v12',
    teeth: 'M2 11l5-3h5v8H7l-5-3zm10-5h9v12h-9zm3 0v2m3-2v2m-3 8v2m3-2v2M2 12h4',
    reset: 'M3 10a9 9 0 1 1 2.4 8M3 4v6h6'
  }

  function addControls(app) {
    const toolbar = document.createElement('div')
    toolbar.className = 'controls'
    toolbar.setAttribute('role', 'group')
    toolbar.setAttribute('aria-label', fr?'Commandes du modèle':'Model controls')
    const hint = document.createElement('div')
    hint.id = 'hint'
    const instructions = matchMedia('(pointer: coarse)').matches
      ? 'Drag to orbit · Pinch to zoom'
      : 'Drag to orbit · Scroll to zoom'
    hint.textContent = local(instructions)
    dock.append(hint, toolbar)

    const group = label => {
      const element = document.createElement('div')
      element.className = 'group'
      element.setAttribute('role', 'group')
      element.setAttribute('aria-label', local(label))
      toolbar.append(element)
      return element
    }

    function button(parent, id, label, design, active, clip) {
      const control = document.createElement('button')
      control.type = 'button'
      control.id = 'button' + id
      control.setAttribute('aria-label', local(label))
      if (active !== undefined) control.setAttribute('aria-pressed', String(active))
      if (design.startsWith('#')) {
        control.className = 'paint'
        control.style.setProperty('--paint', design)
      } else {
        control.className = design
        control.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' + icons[design] + '"/></svg>'
      }
      if (clip) {
        // Puzzles toggles a door's state only when its one-second clip ends.
        control.addEventListener('click', event => {
          if (v3d.SceneUtils.getAnimationActionByName(app, clip)?.isRunning()) {
            event.stopImmediatePropagation()
          }
        }, true)
      }
      const show = () => { hint.textContent = local(label) }
      const hide = () => { hint.textContent = local(instructions) }
      control.addEventListener('focus', show)
      control.addEventListener('blur', hide)
      control.addEventListener('pointerenter', show)
      control.addEventListener('pointerleave', hide)
      control.addEventListener('click', () => {
        if (design === 'reset') {
          app.controls.reset()
        } else if (parent.dataset.single === 'true') {
          for (const item of parent.children) item.setAttribute('aria-pressed', String(item === control))
        } else {
          control.setAttribute('aria-pressed', String(control.getAttribute('aria-pressed') !== 'true'))
        }
      })
      parent.append(control)
    }

    const paint = group('Paint')
    paint.dataset.single = 'true'
    if (jeep) {
      button(paint, 1, 'Blue paint', '#126acf', true)
      button(paint, 2, 'Black paint', '#252627', false)
      button(paint, 3, 'Red paint', '#d41622', false)
      const doors = group('Doors')
      button(doors, 5, 'Left door', 'left', false, 'Empty')
      button(doors, 4, 'Right door', 'right', false, 'Empty.001')
    } else {
      button(paint, 3, 'Orange paint', '#e74900', true)
      button(paint, 2, 'Blue paint', '#4f96e7', false)
      const heads = group('Drill head')
      heads.dataset.single = 'true'
      button(heads, 4, 'Black chuck', 'sleeve', false)
      button(heads, 5, 'Steel chuck', 'teeth', true)
    }
    const actions = group('Actions')
    button(actions, jeep ? 6 : 1, jeep ? 'Engine with sound' : 'Motor with sound', 'power', false, jeep ? null : 'Empty.002')
    button(actions, 'Reset', 'Reset view', 'reset')
  }

  function setCamera(app) {
    const { camera, controls } = app
    controls.targetObj.position.y = jeep ? 0.59 : 1.06
    controls.update()
    controls.saveState()

    // Fit each asset's projected bounds, including space for the controls.
    camera.viewportFit.type = 1
    const fit = () => {
      const aspect = stage.clientWidth / Math.max(1, stage.clientHeight)
      const room = Math.min(.68, Math.max(.44, 1 - 202 / stage.clientHeight))
      const fitY = (jeep ? .16 : .182) / room
      const fitX = (jeep ? .275 : .225) / (.85 * aspect)
      camera.fov = 360 / Math.PI * Math.atan(Math.max(fitX, fitY))
      camera.updateProjectionMatrix()
    }
    fit()
    window.addEventListener('resize', fit)

    const canvas = app.renderer.domElement
    canvas.tabIndex = 0
    canvas.setAttribute('aria-label', fr?'Modèle 3D. Utilisez les flèches pour pivoter, + et − pour zoomer et la touche Début pour réinitialiser.':'3D model. Use arrow keys to orbit, plus and minus to zoom, and Home to reset.')
    canvas.addEventListener('keydown', event => {
      const target = controls.targetObj.position
      const offset = camera.position.clone().sub(target)
      const spherical = new v3d.Spherical().setFromVector3(offset)
      switch (event.key) {
        case 'ArrowLeft': spherical.theta -= .14; break
        case 'ArrowRight': spherical.theta += .14; break
        case 'ArrowUp': spherical.phi -= .12; break
        case 'ArrowDown': spherical.phi += .12; break
        case '+': case '=': spherical.radius *= .9; break
        case '-': spherical.radius /= .9; break
        case 'Home': event.preventDefault(); controls.reset(); return
        default: return
      }
      event.preventDefault()
      spherical.phi = Math.min(controls.maxPolarAngle, Math.max(.001, spherical.phi))
      camera.position.copy(offset.setFromSpherical(spherical)).add(target)
      controls.update()
    })
  }

  try {
    const options = v3d.PL.execInitPuzzles({ container: 'stage' }).initOptions
    const app = new v3d.App('stage', { alpha: options.useBkgTransp })
    if (!app.renderer) throw new Error('WebGL unavailable')
    app.ExternalInterface = {}
    app.renderer.domElement.addEventListener('webglcontextlost', fail)
    report(0)
    app.loadScene(scene, () => {
      if (failed) return
      try {
        app.enableControls()
        setCamera(app)
        addControls(app)
        v3d.PL.init(app, options)
        app.addEventListener('firstFrameRendered', () => {
          if (failed) return
          clearTimeout(stalled)
          loading.hidden = true
          dock.hidden = false
        })
        app.run()
      } catch (error) {
        fail(error)
      }
    }, report, fail)
  } catch (error) {
    fail(error)
  }
})()
