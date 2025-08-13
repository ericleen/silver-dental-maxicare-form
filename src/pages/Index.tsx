import { useEffect } from "react";

const Index = () => {
  useEffect(() => {
    // Dynamically adjust iframe height based on content
    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== "https://form.jotform.com") return;
      
      const iframe = document.getElementById("jotform-iframe") as HTMLIFrameElement;
      if (iframe && event.data.type === "setHeight") {
        iframe.style.height = event.data.value + "px";
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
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
          <div className="bg-card/50 backdrop-blur-sm rounded-2xl border border-border/50 p-1 shadow-2xl">
            <div className="bg-card rounded-xl overflow-hidden">
              <iframe
                id="jotform-iframe"
                title="Contact Form"
                src="https://form.jotform.com/252236925849064"
                frameBorder="0"
                scrolling="no"
                className="w-full h-[800px] border-0"
                allow="geolocation; microphone; camera"
              />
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
