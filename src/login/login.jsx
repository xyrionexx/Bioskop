import "./login.css"
import leftContent from "./leftContent.png"
import Google from "./google.png"
import Apple from "./apple.png"
import facebook from "./facebook.jpg"
export default function Login(){
    return (
        <>
        <div className="login">
            <div className="loginFrom">
                <div className="leftContent">
                    <img src={leftContent} alt="" />
                </div>
                <div className="rightContent">
                    <h2>Hello</h2>
                    <h2>Welcome Back!</h2>
                    <div className="input">
                        <input type="text" placeholder="Username"/>
                        <input type="password" placeholder="Password"/>
                    </div>
                    <div className="forgotPassword">
                        <button>Forgot Password?</button>
                    </div>
                    <div className="sumbit"><button type="sumbit">Sign In</button></div>
                    <div className="or">
                        <div className="line">
                            <h1>Or Continue with </h1>
                        </div>
                            <div className="sosialMedia">
                                <div className="google">
                                    <button>
                                        <img src={Google} alt="" />
                                    </button>
                                </div>
                                <div className="apple">
                                    <button>
                                        <img src={Apple} alt="" />
                                    </button>
                                </div>
                                <div className="facebook">
                                    <button>
                                        <img src={facebook} alt="" />
                                    </button>
                                </div>
                            </div>
                        <div className="createAccount">
                            <button>Don’t Have Account ?<span>Create Account!</span></button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </>
    )
}