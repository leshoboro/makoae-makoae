import React from "react";
import { Nav } from "react-bootstrap";


function Sidebar({ links }) {
  return (
    <div className="sidebar bg-dark text-white p-3">
      <h5 className="mb-4">Menu</h5>
      <Nav className="flex-column">
        {links.map((link, index) => (
          <Nav.Link key={index} href={link.path} className="text-white">
            {link.label}
          </Nav.Link>
        ))}
      </Nav>
    </div>
  );
}

export default Sidebar;
