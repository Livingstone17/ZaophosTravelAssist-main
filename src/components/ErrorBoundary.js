import React, { Component} from 'react'


class ErrorBoundary extends Component {
    constructor(props) {
      super(props)
    
      this.state = {
         hasErrors: false
      }
    }

    static getDerivedStateFromError(error){
        return {
        hasErrors:true
        }
    }

  componentDidCatch(error, info) {
    console.error('Application section failed:', error, info);
  }

  render() {
    if (this.state.hasErrors) {
        return (
            <div role="alert">
              <h2>Something went wrong</h2>
              <button type="button" onClick={() => this.setState({ hasErrors: false })}>Try again</button>
            </div>
          )
    }
    return (
        this.props.children
    )
    
  }
}

export default ErrorBoundary