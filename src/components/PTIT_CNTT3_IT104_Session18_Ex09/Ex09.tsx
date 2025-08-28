import React, { useReducer, useState } from "react";

type FormState = {
    email: string;
    password: string;
};

type Action =
    | { type: "SET_EMAIL"; payload: string }
    | { type: "SET_PASSWORD"; payload: string }
    | { type: "RESET" };

const initialState: FormState = {
    email: "",
    password: "",
};

const reducer = (state: FormState, action: Action): FormState => {
    switch (action.type) {
        case "SET_EMAIL":
            return { ...state, email: action.payload };
        case "SET_PASSWORD":
            return { ...state, password: action.payload };
        case "RESET":
            return initialState;
        default:
            return state;
    }
};

function Login() {
    const [state, dispatch] = useReducer(reducer, initialState);
    const [rememberMe, setRememberMe] = useState(false);
    const [error, setError] = useState("");

    const validateEmail = (email: string) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    const handleLogin = () => {
        if (!validateEmail(state.email)) {
            setError("Email không hợp lệ!");
            return;
        }
        if (state.password.length < 6) {
            setError("Mật khẩu phải có ít nhất 6 ký tự!");
            return;
        }

        setError("");
        alert("Đăng nhập thành công!");
        dispatch({ type: "RESET" });
        setRememberMe(false);
    };

    return (
        <div>
            <h2>Login</h2>
            <div>
                <label>Email:</label>
                <input
                    type="text"
                    value={state.email}
                    onChange={(e) =>
                        dispatch({ type: "SET_EMAIL", payload: e.target.value })
                    }
                />
            </div>
            <div>
                <label>Password:</label>
                <input
                    type="password"
                    value={state.password}
                    onChange={(e) =>
                        dispatch({ type: "SET_PASSWORD", payload: e.target.value })
                    }
                />
            </div>
            <div>
                <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                />
                <label>Remember me</label>
            </div>
            {error && <p style={{ color: "red" }}>{error}</p>}
            <button onClick={handleLogin}>Login</button>
            <div>
                <a href="#">Forgot password?</a>
            </div>
        </div>
    );
}

export default Login;
