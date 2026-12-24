import { Component } from 'react'
import type { ReactNode } from 'react'

interface Props {
  fallback: ReactNode
  children: ReactNode
}

interface State {
  hasError: boolean
}

/**
 * Catches GLTF load errors (useGLTF suspends then throws) and renders the
 * procedural fallback instead of crashing the scene.
 */
export default class GLBErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(error: Error) {
    console.warn('[glb] model failed to load — using fallback:', error.message)
  }

  render() {
    return this.state.hasError ? this.props.fallback : this.props.children
  }
}
