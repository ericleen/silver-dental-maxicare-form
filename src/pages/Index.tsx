import { useEffect } from "react";

const Index = () => {
  useEffect(() => {
    // Load JotForm script dynamically
    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.src = 'https://form.jotform.com/jsform/252236925849064';
    script.async = true;
    
    const formContainer = document.getElementById('jotform-container');
    if (formContainer) {
      formContainer.appendChild(script);
    }

    return () => {
      // Cleanup script if component unmounts
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-4">
            Contact Form
          </h1>
          <p className="text-muted-foreground text-lg">
            Please fill out the form below and we'll get back to you soon.
          </p>
        </div>

        {/* Form Container */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-card/50 backdrop-blur-sm rounded-2xl border border-border/50 p-6 shadow-2xl">
            <div className="bg-card rounded-xl p-4">
              <div id="jotform-container" className="w-full"></div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-muted-foreground">
          <p className="text-sm">Powered by modern web technologies</p>
        </div>
      </div>
    </div>
  );
};

export default Index;
