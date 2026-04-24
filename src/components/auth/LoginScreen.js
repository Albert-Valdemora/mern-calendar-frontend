import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useForm } from '../../hooks/useForm';
import { startLogin, startRegister } from '../../actions/auth';
import Swal from 'sweetalert2';

import './login.css';

export const LoginScreen = () => {

    const dispatch = useDispatch();
    const [showPassword, setShowPassword] = useState(false);

    const [formLoginValues, handleLoginInputChange] = useForm({
        lEmail: '',
        lPassword: ''
    });

    const [formRegisterValues, handleRegisterInputChange] = useForm({
        rName: '',
        rEmail: '',
        rPassword1: '',
        rPassword2: ''
    });

    const { lEmail, lPassword } = formLoginValues;
    const { rName, rEmail, rPassword1, rPassword2 } = formRegisterValues;

    const handleLogin = (e) => {
        e.preventDefault();
        dispatch(startLogin(lEmail, lPassword));
    }

    const handleRegister = (e) => {
        e.preventDefault();

        if (rPassword1 !== rPassword2) {
            return Swal.fire('Error', 'Las contraseñas deben de ser iguales', 'error');
        }
        dispatch(startRegister(rEmail, rPassword1, rName));
    }

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    }

    return (
        <div className="login-page">
            {/* Top Navigation Bar */}
            <nav className="login-nav">
                <div className="login-nav__brand">
                    <span className="material-symbols-outlined login-nav__icon">calendar_month</span>
                    <span className="login-nav__title">CalendarApp</span>
                </div>
                <div className="login-nav__actions">
                    <span className="login-nav__text">Don't have an account?</span>
                    <a href="#register" className="login-nav__link">Sign up now</a>
                </div>
            </nav>

            <div className="login-content">
                {/* Left Hero Panel */}
                <div className="login-hero">
                    <div className="login-hero__bg-shapes">
                        <div className="login-hero__shape login-hero__shape--1"></div>
                        <div className="login-hero__shape login-hero__shape--2"></div>
                        <div className="login-hero__shape login-hero__shape--3"></div>
                    </div>

                    <div className="login-hero__content">
                        <h1 className="login-hero__heading">
                            Schedule Your<br />Success.
                        </h1>
                        <p className="login-hero__subtitle">
                            Join thousands of developers managing their
                            sprints, meetings, and deadlines with our
                            modern MERN stack solution.
                        </p>

                        <div className="testimonial-card">
                            <div className="testimonial-stars">
                                <span className="material-symbols-outlined star filled">star</span>
                                <span className="material-symbols-outlined star filled">star</span>
                                <span className="material-symbols-outlined star filled">star</span>
                                <span className="material-symbols-outlined star filled">star</span>
                                <span className="material-symbols-outlined star filled">star</span>
                            </div>

                            <p className="testimonial-text">
                                "The cleanest calendar interface I've used. The API
                                integrations are seamless."
                            </p>

                            <div className="testimonial-user">
                                <div className="user-avatar">
                                    <div className="user-avatar-placeholder"></div>
                                </div>
                                <div className="user-info">
                                    <p className="user-name">Alex Chen</p>
                                    <p className="user-role">Senior Frontend Dev</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Form Panel */}
                <div className="login-form-panel">
                    <div className="login-form-wrapper">
                        <div className="login-form-header">
                            <h2 className="login-form__title">Welcome Back</h2>
                            <p className="login-form__subtitle">Please enter your details to sign in.</p>
                        </div>

                        <form className="login-form" onSubmit={handleLogin} id="login-form">
                            {/* Email Field */}
                            <div className="form-field">
                                <label className="form-field__label" htmlFor="lEmail">Email Address</label>
                                <div className="form-field__input-wrapper">
                                    <span className="material-symbols-outlined form-field__icon">mail</span>
                                    <input
                                        type="email"
                                        id="lEmail"
                                        name="lEmail"
                                        value={lEmail}
                                        onChange={handleLoginInputChange}
                                        className="form-field__input"
                                        placeholder="name@company.com"
                                        autoComplete="email"
                                    />
                                </div>
                            </div>

                            {/* Password Field */}
                            <div className="form-field">
                                <div className="form-field__label-row">
                                    <label className="form-field__label" htmlFor="lPassword">Password</label>
                                    <a href="#forgot" className="form-field__forgot-link">Forgot Password?</a>
                                </div>
                                <div className="form-field__input-wrapper">
                                    <span className="material-symbols-outlined form-field__icon">lock</span>
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        id="lPassword"
                                        name="lPassword"
                                        value={lPassword}
                                        onChange={handleLoginInputChange}
                                        className="form-field__input"
                                        placeholder="••••••••"
                                        autoComplete="current-password"
                                    />
                                    <button
                                        type="button"
                                        className="form-field__toggle-password"
                                        onClick={togglePasswordVisibility}
                                        aria-label="Toggle password visibility"
                                    >
                                        <span className="material-symbols-outlined">
                                            {showPassword ? 'visibility_off' : 'visibility'}
                                        </span>
                                    </button>
                                </div>
                            </div>

                            {/* Remember Me */}
                            <div className="form-field__remember">
                                <input type="checkbox" id="remember-me" className="form-field__checkbox" />
                                <label htmlFor="remember-me" className="form-field__remember-label">
                                    Remember me for 30 days
                                </label>
                            </div>

                            {/* Submit Button */}
                            <button type="submit" className="login-btn" id="login-submit-btn">
                                Sign in
                            </button>
                        </form>

                        {/* Divider */}
                        <div className="login-divider">
                            <span className="login-divider__line"></span>
                            <span className="login-divider__text">Or continue with</span>
                            <span className="login-divider__line"></span>
                        </div>

                        {/* Social Buttons */}
                        <div className="login-social">
                            <button type="button" className="login-social__btn" id="google-login-btn">
                                <svg className="login-social__icon" viewBox="0 0 24 24" width="20" height="20">
                                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
                                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                                </svg>
                                <span>Google</span>
                            </button>
                            <button type="button" className="login-social__btn" id="facebook-login-btn">
                                <svg className="login-social__icon" viewBox="0 0 24 24" width="20" height="20">
                                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" fill="#1877F2" />
                                </svg>
                                <span>Facebook</span>
                            </button>
                        </div>

                        {/* Footer Text */}
                        <p className="login-footer">
                            Protected by reCAPTCHA and subject to the Google{' '}
                            <a href="#privacy" className="login-footer__link">Privacy Policy</a> and{' '}
                            <a href="#terms" className="login-footer__link">Terms of Service</a>.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}