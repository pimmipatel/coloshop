import { useEffect } from 'react';
import { Link } from 'react-router-dom';

const Contact = () => {
  useEffect(() => {
    window.initContactPage?.();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted');
  };

  return (
    <>
      <div className=" container " style={{ marginTop: '100px' }}>
        <div className="row">
          <div className="col-lg-6 mb-4">
            <h1 className="mb-4">Contact Us</h1>
            <p className="mb-2">
              <i className="fa fa-phone me-2 text-primary"></i>
              <span className="text-muted">(800) 686-6688</span>
            </p>
            <p>
              <i className="fa fa-envelope me-2 text-primary"></i>
              <span className="text-muted">info.deercreative@gmail.com</span>
            </p>
          </div>
          <div className="col-lg-6">
            <form
              onSubmit={handleSubmit}
              className="p-4 border rounded shadow-sm bg-light"
            >
              <div className="form-group mb-3">
                <label htmlFor="name" className="form-label">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  className="form-control"
                  placeholder="Enter your name"
                  required
                />
              </div>
              <div className="form-group mb-3">
                <label htmlFor="email" className="form-label">
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="form-control"
                  placeholder="Enter your email"
                  required
                />
              </div>
              <div className="form-group mb-3">
                <label htmlFor="message" className="form-label">
                  Your Message
                </label>
                <textarea
                  id="message"
                  className="form-control"
                  rows="5"
                  placeholder="Write your message here"
                  required
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary w-100">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
      <style>.contact{'margin-top:100px'}</style>
    </>
  );
};

export default Contact;
