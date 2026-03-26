function Footer() {
    return (
      <footer className="bg-white px-4 py-16 text-[#1c1c1c] sm:px-6 lg:px-10">
        <div className="mx-auto max-w-300">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
            
            {/* Column 1 */}
            <div>
              {/* Logo */}
              <div className="flex items-center gap-3">
                <div className="grid grid-cols-2 gap-1">
                  <span className="h-3 w-3 rounded-full bg-accent" />
                  <span className="h-3 w-3 rounded-full bg-[#9fb23a]" />
                  <span className="h-3 w-3 rounded-full bg-[#9fb23a]" />
                  <span className="h-3 w-3 rounded-full bg-accent" />
                </div>
  
                <span className="text-xl font-bold">AigbeDigital</span>
              </div>
  
              <p className="mt-6 max-w-65 text-sm leading-7 text-[#666]">
                AigbeDigital is a company that focus on developing company’s strategy for increase digital marketing
              </p>
  
              {/* Social Icons (placeholders) */}
              <div className="mt-6 flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#eef2e3]">
                  f
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#eef2e3]">
                  t
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#eef2e3]">
                  i
                </div>
              </div>
            </div>
  
            {/* Column 2 */}
            <div>
              <h4 className="text-lg font-semibold">Menu</h4>
              <ul className="mt-6 space-y-3 text-sm text-[#666]">
                <li>Home</li>
                <li>Features</li>
                <li>Pricing About</li>
                <li>Contact Us</li>
              </ul>
            </div>
  
            {/* Column 3 */}
            <div>
              <h4 className="text-lg font-semibold">Services</h4>
              <ul className="mt-6 space-y-3 text-sm text-[#666]">
                <li>Content Strategy</li>
                <li>Content Development</li>
                <li>Content Creation</li>
                <li>Content Optimization</li>
              </ul>
            </div>
  
            {/* Column 4 */}
            <div>
              <h4 className="text-lg font-semibold">Company</h4>
              <ul className="mt-6 space-y-3 text-sm text-[#666]">
                <li>Site Map</li>
                <li>Terms of Use</li>
                <li>Privacy Notice</li>
                <li>Cookies</li>
                <li>Modern Slavery</li>
              </ul>
            </div>
          </div>
  
          {/* Bottom */}
          <div className="mt-12 border-t border-[#e5e5e5] pt-6 text-center text-sm text-[#777]">
            © Copyright Markethink. All right reserved
          </div>
        </div>
      </footer>
    )
  }
  
  export default Footer