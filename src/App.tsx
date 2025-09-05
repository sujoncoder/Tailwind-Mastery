import Aspect from "./components/Aspect"
import BackdropExample from "./components/Backdrop"
import BackgroundAttachmentDemo from "./components/BackgroundAttachmentDemo"
import ChatUI from "./components/ChatUI"
import Checked from "./components/Checked"
import { Container } from "./components/Container"
import GradientText from "./components/GradientText"
import InsetShadowExample from "./components/InsetShadowExample"
import IsolationDemo from "./components/Isolation"
import Navbar from "./components/Navbar"
import OpenClose from "./components/OpenClose"
import OverflowDemo from "./components/Overflow"
import PositionDemo from "./components/Position"
import Profile from "./components/Profile"
import ShrinkExample from "./components/ShrinkExample"
import StartingDemo from "./components/Starting"
import VisibilityDemo from "./components/VisibilityDemo"


const App = () => {
  return (
    <>
      <div className="relative [background:radial-gradient(125%_100%_at_50%_0%,_#FFF_6.32%,_#E0F0FF_29.28%,_#E7EFFD_68.68%,_#FFF_100%)]">
        <Container>
          <Navbar />
          <GradientText />
          <ChatUI />
          <Profile />
          <ShrinkExample />
          <BackgroundAttachmentDemo />
          <BackdropExample />
          <InsetShadowExample />
          <PositionDemo />
          <VisibilityDemo />
          <Checked />
          <OverflowDemo />
          <IsolationDemo />
          <Aspect />
          <OpenClose />
          <StartingDemo />
        </Container>
      </div>
    </>
  )
}
export default App;