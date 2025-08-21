"use client"
import { Button } from "../components/ui/button";
import { UserButton, useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation"

export default function HomePage() {
  const router = useRouter()
  const {user}=useUser();
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0">
              <h1 className="text-xl font-bold text-foreground">AI Short Video Generator</h1>
            </div>
           <div className="flex space-x-4">
  {user ? (
    <UserButton />
  ) : (
    <>
      <Button
        variant="ghost"
        onClick={() => router.push("/sign-in")}
        className="text-sm font-medium"
      >
        Sign In
      </Button>
      <Button
        onClick={() => router.push("/sign-in")}
        className="text-sm font-medium"
      >
        Sign Up
      </Button>
    </>
  )}
</div>

          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4 sm:text-5xl lg:text-6xl">
              Create Amazing Short Videos
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Transform your ideas into engaging short videos with the power of AI. Fast, easy, and professional results
              every time.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <Button
              size="lg"
                onClick={() =>
                       user ? router.push("/dashboard/create-new") : router.push("/sign-in")
                       }
              className="h-32 text-lg font-semibold flex flex-col items-center justify-center space-y-2 hover:scale-105 transition-transform"
            >
              <div className="text-2xl mb-2">🎬</div>
              <div>Create Short Video</div>
              <div className="text-sm opacity-80">Start creating now</div>
            </Button>

            <Button
              variant="outline"
              size="lg"
              onClick={() =>
                       user ? router.push("/dashboard") : router.push("/sign-in")
                       }
              className="h-32 text-lg font-semibold flex flex-col items-center justify-center space-y-2 hover:scale-105 transition-transform"
            >
              <div className="text-2xl mb-2">📊</div>
              <div>Dashboard</div>
              <div className="text-sm opacity-80">Manage your videos</div>
            </Button>
          </div>
        </div>
      </main>

      {/* Features Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-foreground mb-4">Why Choose Our AI Video Generator?</h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Powerful features designed to make video creation simple, fast, and professional
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Feature 1 */}
            <div className="text-center p-6 rounded-lg bg-background border hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">⚡</div>
              <h4 className="text-xl font-semibold text-foreground mb-3">Lightning Fast</h4>
              <p className="text-muted-foreground">
                Generate professional videos in minutes, not hours. Our AI processes your content at incredible speed.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="text-center p-6 rounded-lg bg-background border hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">🎨</div>
              <h4 className="text-xl font-semibold text-foreground mb-3">Smart Templates</h4>
              <p className="text-muted-foreground">
                Choose from hundreds of AI-optimized templates designed for maximum engagement and reach.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="text-center p-6 rounded-lg bg-background border hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">🔧</div>
              <h4 className="text-xl font-semibold text-foreground mb-3">Easy Customization</h4>
              <p className="text-muted-foreground">
                Personalize every aspect of your video with our intuitive drag-and-drop editor.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="text-center p-6 rounded-lg bg-background border hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">📱</div>
              <h4 className="text-xl font-semibold text-foreground mb-3">Mobile Optimized</h4>
              <p className="text-muted-foreground">
                All videos are automatically optimized for social media platforms and mobile viewing.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="text-center p-6 rounded-lg bg-background border hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">🎵</div>
              <h4 className="text-xl font-semibold text-foreground mb-3">AI Audio Sync</h4>
              <p className="text-muted-foreground">
                Automatically sync music and sound effects to match your video's rhythm and mood.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="text-center p-6 rounded-lg bg-background border hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">📈</div>
              <h4 className="text-xl font-semibold text-foreground mb-3">Analytics Dashboard</h4>
              <p className="text-muted-foreground">
                Track performance metrics and optimize your content strategy with detailed insights.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
              {/* Company Info */}
              <div className="text-center md:text-left">
                <h3 className="text-lg font-semibold text-white mb-3">AI Short Video Generator</h3>
                <p className="text-sm text-gray-300">
                  Empowering creators with cutting-edge AI technology to produce professional short videos effortlessly.
                </p>
              </div>

              {/* Quick Links */}
              <div className="text-center">
                <h4 className="text-md font-medium text-white mb-3">Quick Links</h4>
                <div className="space-y-2">
                  <div className="text-sm text-gray-300 hover:text-white cursor-pointer transition-colors">
                    Privacy Policy
                  </div>
                  <div className="text-sm text-gray-300 hover:text-white cursor-pointer transition-colors">
                    Terms of Service
                  </div>
                  <div className="text-sm text-gray-300 hover:text-white cursor-pointer transition-colors">Support</div>
                </div>
              </div>

              {/* Contact */}
              <div className="text-center md:text-right">
                <h4 className="text-md font-medium text-white mb-3">Contact</h4>
                <div className="space-y-2">
                  <div className="text-sm text-gray-300">gerawerkzewudu2121@gmail.com</div>
                  <div className="text-sm text-gray-300">+251987755878</div>
                </div>
              </div>
            </div>

            {/* Copyright */}
            <div className="border-t border-gray-700 pt-6 text-center">
              <p className="text-sm text-gray-300">
                © 2025 AI Short Video Generator. All rights reserved. | Developed by{" "}
                <span className="font-medium text-white">Gerawerk</span>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
