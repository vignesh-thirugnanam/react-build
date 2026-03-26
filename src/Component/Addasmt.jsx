import React, { useState } from 'react';
// If you need navigation after submit, uncomment the next line
// import { useNavigate } from 'react-router-dom';

const Addasmt = () => {
  // Form state
  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState(['', '', '', '']); // 4 options
  const [answer, setAnswer] = useState('');

  // UI state
  const [touched, setTouched] = useState({
    question: false,
    option0: false,
    option1: false,
    option2: false,
    option3: false,
    answer: false,
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitMsg, setSubmitMsg] = useState({ type: '', text: '' });

  // const navigate = useNavigate(); // If you want to redirect on success

  const markTouched = (name) =>
    setTouched((prev) => ({ ...prev, [name]: true }));

  const handleOptionChange = (index, value) => {
    const next = [...options];
    next[index] = value;
    setOptions(next);
    setSubmitMsg({ type: '', text: '' });
  };

  const validate = () => {
    const errors = {
      question: '',
      option0: '',
      option1: '',
      option2: '',
      option3: '',
      answer: '',
    };

    if (!question.trim()) errors.question = 'Question is required.';
    options.forEach((opt, i) => {
      if (!opt.trim()) errors[`option${i}`] = `Option ${i + 1} is required.`;
    });
    if (!answer.trim()) errors.answer = 'Answer is required.';

    return errors;
  };

  const hasErrors = (errs) =>
    Object.values(errs).some((msg) => msg && msg.length > 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitMsg({ type: '', text: '' });

    // Validate
    const errors = validate();

    // Mark all fields as touched so invalid styling shows
    setTouched({
      question: true,
      option0: true,
      option1: true,
      option2: true,
      option3: true,
      answer: true,
    });

    if (hasErrors(errors)) {
      // Build alert with specific missing fields
      const missing = [];
      if (errors.question) missing.push('Question');
      options.forEach((_, i) => {
        if (errors[`option${i}`]) missing.push(`Option ${i}`);
      });
      if (errors.answer) missing.push('Answer');

      // Show browser alert for specific fields
      alert(`Please enter: ${missing.join(', ')}`);
      return;
    }

    try {
      setSubmitting(true);

      // TODO: Submit the payload to your API here
      const payload = { question, options, answer };
      console.log('Submitting payload:', payload);

      // Example success handling
      setSubmitMsg({ type: 'success', text: 'Assessment created successfully!' });

      // Optional: reset form
      // setQuestion('');
      // setOptions(['', '', '', '']);
      // setAnswer('');
      // setTouched({ question: false, option0: false, option1: false, option2: false, option3: false, answer: false });

      // Optional: navigate to another route
      // navigate('/add-asmt');

    } catch (err) {
      setSubmitMsg({ type: 'danger', text: 'Something went wrong. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  // Helpers for invalid state
  const errors = validate();
  const invalidClass = (name) => (touched[name] && errors[name] ? 'is-invalid' : '');

  return (
    <div className="container" style={{ maxWidth: 800 }}>
      <div className="row justify-content-center">
        <div className="card mt-5 p-3">
          <h4 id="h4" className="text-center mb-3">Add Policy</h4>

          <div className="card-body">
            {submitMsg.text && (
              <div className={`alert alert-${submitMsg.type}`} role="alert">
                {submitMsg.text}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              {/* Question */}
              <div className="mb-3">
                <label id="questionText" htmlFor="question" className="form-label">
                  Policy Name
                </label>
                <input
                  id="question"
                  name="question"
                  type="text"
                  className={`form-control ${invalidClass('question')}`}
                  placeholder="Enter policy Name"
                  value={question}
                  onChange={(e) => {
                    setQuestion(e.target.value);
                    setSubmitMsg({ type: '', text: '' });
                  }}
                  onBlur={() => markTouched('question')}
                />
                {touched.question && errors.question && (
                  <div className="invalid-feedback">{errors.question}</div>
                )}
              </div>

              {/* Options */}
              <div className="row">
                {["Version", "Meta Data", "version","aproval"].map((i) => (
                  <div className="col-md-6 mb-3" key={i}>
                    <label id={`optionText${i}`} htmlFor={`option${i}`} className="form-label">
                      {i}
                    </label>
                    <input
                      id={`option${i}`}
                      name={`option${i}`}
                      type="text"
                      className={`form-control ${invalidClass(`${i}`)}`}
                      placeholder={`Enter ${i}`}
                      value={options[i]}
                      onChange={(e) => handleOptionChange(i, e.target.value)}
                      onBlur={() => markTouched(`option${i}`)}
                    />
                    {touched[`option${i}`] && errors[`option${i}`] && (
                      <div className="invalid-feedback">{errors[`option${i}`]}</div>
                    )}
                  </div>
                ))}
              </div>

              {/* Answer */}
              <div className="mb-4">
                <label id="answerText" htmlFor="answer" className="form-label">
                  Archive Rules
                </label>
                <input
                  id="answer"
                  name="answer"
                  type="text"
                  className={`form-control ${invalidClass('answer')}`}
                  placeholder="Enter the Rules"
                  value={answer}
                  onChange={(e) => {
                    setAnswer(e.target.value);
                    setSubmitMsg({ type: '', text: '' });
                  }}
                  onBlur={() => markTouched('answer')}
                />
                {touched.answer && errors.answer && (
                  <div className="invalid-feedback">{errors.answer}</div>
                )}
              </div>

              {/* Submit */}
              <div className="d-flex justify-content-center">
                <button
                  id="btn"
                  type="submit"
                  className="btn btn-primary w-50"
                  disabled={submitting}
                >
                  {submitting ? 'Submitting…' : 'Add policy'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Addasmt;