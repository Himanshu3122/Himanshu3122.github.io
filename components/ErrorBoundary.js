import React from 'react'

/* Shows a short message instead of breaking the page if a child component fails */
export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <p className="text-sm text-parchment-400 text-center py-6">
          {this.props.message || 'This part of the page could not be displayed.'}
        </p>
      )
    }
    return this.props.children
  }
}
