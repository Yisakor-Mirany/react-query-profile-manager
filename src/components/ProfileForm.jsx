import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useProfile } from "../hooks/useProfile";
import LoadingSpinner from "./LoadingSpinner";
import ErrorMessage from "./ErrorMessage";
import SuccessMessage from "./SuccessMessage";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ProfileForm() {
  const { query, mutation } = useProfile();
  const { data: profile, isLoading, isError, error: queryError } = query;
  const { mutate: saveProfile, isPending, isSuccess, error: mutationError } = mutation;

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isDirty },
  } = useForm();

  // Populate form fields once the remote data resolves (or refreshes after save)
  useEffect(() => {
    if (profile) {
      reset(profile);
    }
  }, [profile, reset]);

  function onSubmit(formData) {
    saveProfile(formData, {
      onSuccess: (savedData) => {
        // Sync form baseline to the server-confirmed values so isDirty resets to false
        reset(savedData);
      },
      onError: (err) => {
        // Handle simulated 409 Conflict by wiring the error into the email field
        if (err?.response?.status === 409) {
          setError("email", {
            type: "server",
            message: err.response.data?.message ?? "Email already exists.",
          });
        }
      },
    });
  }

  if (isLoading) return <LoadingSpinner />;
  if (isError) return <ErrorMessage message={queryError?.message} />;

  const isSaveDisabled = isPending || !isDirty;

  return (
    <section className="form-card">
      <header className="form-header">
        <h1>User Profile</h1>
        <p className="form-subtitle">Update your account details below.</p>
      </header>

      {/* Show success banner only when mutation just succeeded */}
      {isSuccess && <SuccessMessage />}

      {/* Show non-conflict mutation errors as a top-level banner */}
      {mutationError && mutationError?.response?.status !== 409 && (
        <ErrorMessage message={mutationError.message} />
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        {/* ── Username ── */}
        <div className="field-group">
          <label htmlFor="username" className="field-label">
            Username <span className="required">*</span>
          </label>
          <input
            id="username"
            type="text"
            className={`field-input ${errors.username ? "field-input--error" : ""}`}
            placeholder="johndoe"
            {...register("username", { required: "Username is required." })}
          />
          {errors.username && (
            <p className="field-error" role="alert">
              {errors.username.message}
            </p>
          )}
        </div>

        {/* ── Email ── */}
        <div className="field-group">
          <label htmlFor="email" className="field-label">
            Email <span className="required">*</span>
          </label>
          <input
            id="email"
            type="email"
            className={`field-input ${errors.email ? "field-input--error" : ""}`}
            placeholder="john@example.com"
            {...register("email", {
              required: "Email is required.",
              pattern: {
                value: EMAIL_PATTERN,
                message: "Please enter a valid email address.",
              },
            })}
          />
          {errors.email && (
            <p className="field-error" role="alert">
              {errors.email.message}
            </p>
          )}
          <p className="field-hint">
            Try <code>conflict@example.com</code> to simulate a 409 error.
          </p>
        </div>

        {/* ── Bio ── */}
        <div className="field-group">
          <label htmlFor="bio" className="field-label">
            Bio
          </label>
          <textarea
            id="bio"
            className="field-input field-textarea"
            placeholder="Tell us a little about yourself…"
            rows={4}
            {...register("bio")}
          />
        </div>

        {/* ── Notifications ── */}
        <div className="field-group field-group--inline">
          <input
            id="notifications"
            type="checkbox"
            className="field-checkbox"
            {...register("notifications")}
          />
          <label htmlFor="notifications" className="field-label field-label--checkbox">
            Enable email notifications
          </label>
        </div>

        {/* ── Actions ── */}
        <div className="form-actions">
          <button
            type="submit"
            className="btn btn--primary"
            disabled={isSaveDisabled}
            aria-busy={isPending}
          >
            {isPending ? "Saving…" : "Save Profile"}
          </button>

          {/* Explain why the button is disabled when the form is untouched */}
          {!isDirty && !isPending && (
            <p className="form-hint">Make a change to enable saving.</p>
          )}
        </div>
      </form>
    </section>
  );
}
