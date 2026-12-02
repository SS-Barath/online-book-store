import { useState } from "react";
import InputField from "../inputfield/InputField";
import Button from "../button/Button";
import { toast } from "react-toastify";
import { validateCurrentPassword, validateNewPassword } from "../../helper/validateForm";
import { updatePassword, verifyCurrentPassword } from "../../services/authService";
import "./PasswordCard.css";

const PasswordCard = () => {

    const password_state = { show: false, current: "", new: "", confirm: "", verified: false, isVerifying: false, isSaving: false, currentError: "", errors: {}, showCurrent: false, showNew: false, showConfirm: false, };

    const [password, setPassword] = useState(password_state);

    const handleverifyCurrentPassword = async () => {
        const error = validateCurrentPassword(password.current);
        if(error) {
            setPassword((pass) => ({...pass, currentError: error}));
            return;
        }

        setPassword((pass) => ({...pass, isVerifying: true, currentError: ""}));

        try {
            await verifyCurrentPassword({ currentPassword: password.current});
            setPassword((pass) => ({ ...pass, verified: true, isVerifying: false }));
        }catch(error){
            setPassword((pass) => ({ ...pass, isVerifying: false, currentError: error?.response?.data?.message || "Incorrect password. Please try again."}));
        }
    };

    const handleUpdatePassword = async () => {
        const errors = validateNewPassword(password.new, password.confirm);

        if(Object.keys(errors).length > 0) {
            setPassword((pass) =>({ ...pass, errors }));
            return;
        }

        setPassword((pass) => ({...pass, isSaving:true}));
        try {
            await updatePassword({ currentPassword: password.current, newPassword: password.new });
            toast.success("Password Updated Successfully");
            setPassword({...password_state});
        } catch(error) {
            toast.error(error?.response?.data?.message || "Failed to update password.");
            setPassword((pass) => ({ ...pass, isSaving: false}));
        }
    };

    return (
        <div className="card border-0 shadow-sm rounded-4 mb-3">
            <div className="card-body p-4">
                <div className="d-flex justify-content-between align-items-center">
                    <div>
                        <div className="profile-label mb-0 d-block text-uppercase">Password</div>
                        <p className="mb-0 fw-medium text-muted" style={{ fontSize: "0.9rem"}}>
                            {password.show ? "Update your password below" : "••••••••"}
                        </p>
                    </div>

                    <Button 
                        className={`btn btn-sm fw-semibold ${password.show ? "btn-outline-secondary" : "btn-outline-primary"}`} 
                        onClick={() => { setPassword(password.show ? password_state : { ...password_state, show: true})}}
                        text={password.show ? "✕ Cancel" : "🔒 Change"} 
                    />
                </div>

                {password.show && (
                    <div className="mt-3">
                        <label className="profile-label d-block text-uppercase">Current Password</label>
                        <div className="d-flex gap-2 password-label">
                            <div className="password-wrapper flex-grow-1 position-relative">
                                <InputField
                                    type={password.showCurrent ? "text" : "password"}
                                    className={`form-control ${password.currentError ? "is-invalid" : ""}`}
                                    placeholder="Enter current password"
                                    value={password.current}
                                    disabled={password.verified}
                                    onChange={(e) => setPassword((pass) => ({...pass, current: e.target.value, currentError: ""}
                                ))} />

                                <Button 
                                    className="password-eye border-0 cursor-pointer bg-transparent position-absolute p-0 lh-1" 
                                    type="button" 
                                    onClick={() => setPassword((pass) => ({...pass, showCurrent: !pass.showCurrent }))}
                                    text={password.showCurrent ? "🙈" : "👁"} 
                                />
                            </div>

                            {!password.verified && (
                                <Button 
                                    className="btn btn-outline-primary fw-semibold text-nowrap h-25 verify-button"
                                    onClick={handleverifyCurrentPassword}
                                    disabled={password.isVerifying}
                                    text={password.isVerifying ? <span className="spinner-border spinner-border-sm" /> : "Verify"} />
                            )}
                        </div>

                        {password.currentError && <div className="d-block text-danger mt-1"> ⚠ {password.currentError} </div>}
                        {password.verified && <div className="text-success d-block mt-1">✓ Password Verified </div>}
                    </div>
                )}

                {password.verified && (
                    <div className="mt-3 password-new-section">
                        <div className="mb-3">
                            <label className="profile-label d-block text-uppercase">New Password</label>
                            <div className="password-wrapper position-relative">
                                <InputField
                                    type={password.showNew ? "text" : "password"}
                                    className={`form-control ${password.errors.newPassword ? "is-invalid" : ""}`}
                                    placeholder="Enter new password"
                                    value={password.new}
                                    onChange={(e) => setPassword((pass) => ({...pass, new: e.target.value, errors: { ...pass.errors, newPassword: ""} }))}
                                />

                                <Button className="password-eye border-0 cursor-pointer bg-transparent position-absolute p-0 lh-1" type="button" onClick={() => setPassword((pass) => ({...pass, showNew: !pass.showNew}))} text={password.showNew ?  "🙈" : "👁"} />
                            </div>

                            {password.errors.newPassword && <div className="text-danger mt-1">{password.errors.newPassword} </div>}
                        </div>

                        <div className="mb-3">
                            <label className="profile-label d-block text-uppercase">Confirm New Password</label>
                            <div className="password-wrapper position-relative">
                                <InputField
                                    type={password.showConfirm ? "text" : "password"}
                                    className={`form-control ${password.errors.confirmPassword ? "is-invalid" : ""} ${password.confirm && password.new === password.confirm ? "is-valid" : ""}`}
                                    placeholder="Confirm New Password"
                                    value={password.confirm}
                                    onChange={(e) => setPassword((pass) => ({ ...pass, confirm: e.target.value, errors: { ...pass.errors, confirmPassword: ""} }))}
                                />
                                <Button className="password-eye border-0 cursor-pointer bg-transparent position-absolute p-0 lh-1" type="button" onClick={() => setPassword((pass) => ({ ...pass, showConfirm: !pass.showConfirm}))} text={password.showConfirm ? "🙈" : "👁"} />
                            </div>

                            {password.errors.confirmPassword && <div className="text-danger mt-1">{password.errors.confirmPassword}</div>}
                        </div>

                        <Button
                            className="btn btn-success w-100 fw-semibold"
                            onClick={handleUpdatePassword}
                            disabled={password.isSaving}
                            text={password.isSaving ? "Saving..."  : "Update Password"}
                        />
                    </div>
                )}
            </div>
        </div>
    )
};

export default PasswordCard;
