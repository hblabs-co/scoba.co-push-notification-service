import React from 'react'
import SkyLight from 'react-skylight'
import '../../assets/styles/base/AnimatedModal.scss'

class AnimatedModal extends React.Component {
  show = () => {
    this.animatedModal.show()
  }

  render() {
    return (
      <SkyLight
        ref={ref => {
          this.animatedModal = ref
        }}
        hideOnOverlayClicked
        title="Hi, I'm a simple modal"
        transitionDuration={300}
        className="pnsMainModal"
      >
        HOLA HOLA
        {this.props.children}
      </SkyLight>
    )
  }
}

export default AnimatedModal
