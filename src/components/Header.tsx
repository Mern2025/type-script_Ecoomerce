import { motion } from "framer-motion";
import { ShoppingCart, Search, Menu, User } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";

interface HeaderProps {
  cartItemsCount: number;
  onCartClick: () => void;
}

export function Header({ cartItemsCount, onCartClick }: HeaderProps) {
  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 w-full border-b bg-white"
    >
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <motion.h1
              whileHover={{ scale: 1.05 }}
              className="text-2xl cursor-pointer"
            >
              STORE
            </motion.h1>
            <nav className="hidden md:flex items-center gap-6">
              <motion.a
                whileHover={{ y: -2 }}
                href="#"
                className="hover:text-gray-600 transition-colors"
              >
                New Arrivals
              </motion.a>
              <motion.a
                whileHover={{ y: -2 }}
                href="#"
                className="hover:text-gray-600 transition-colors"
              >
                Men
              </motion.a>
              <motion.a
                whileHover={{ y: -2 }}
                href="#"
                className="hover:text-gray-600 transition-colors"
              >
                Women
              </motion.a>
              <motion.a
                whileHover={{ y: -2 }}
                href="#"
                className="hover:text-gray-600 transition-colors"
              >
                Accessories
              </motion.a>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 bg-gray-100 rounded-lg px-3 py-2">
              <Search className="w-4 h-4 text-gray-500" />
              <Input
                type="search"
                placeholder="Search products..."
                className="border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 w-[200px]"
              />
            </div>

            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <Button variant="ghost" size="icon" className="hidden md:flex">
                <User className="w-5 h-5" />
              </Button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <Button
                variant="ghost"
                size="icon"
                className="relative"
                onClick={onCartClick}
              >
                <ShoppingCart className="w-5 h-5" />
                {cartItemsCount > 0 && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 15 }}
                  >
                    <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0">
                      {cartItemsCount}
                    </Badge>
                  </motion.div>
                )}
              </Button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="w-5 h-5" />
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.header>
  );
}