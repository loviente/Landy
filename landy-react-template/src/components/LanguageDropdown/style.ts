import styled from "styled-components";

export const GlobeWrapper = styled.div`
  display: inline-flex;
  align-items: center;
`;

interface MenuProps {
  open: boolean;
}

export const MenuContainer = styled.div<MenuProps>`
  position: absolute;
  background: #fff;
  border: 1px solid rgba(0, 0, 0, 0.12);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
  border-radius: 8px;
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 120px;
  z-index: 2147483647; // super high to always be in front
  transition: transform 140ms ease, opacity 140ms ease;
  transform-origin: top left;
  opacity: ${({ open }) => (open ? 1 : 0)};
  transform: ${({ open }) => (open ? "translateY(0px) scale(1)" : "translateY(-6px) scale(0.98)")};
`;

export const MenuButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  background: transparent;
  border: none;
  padding: 6px 8px;
  font-size: 14px;
  transition: background 0.2s ease;

  &:hover {
    background: rgba(0, 0, 0, 0.05);
    border-radius: 6px;
  }

  img {
    display: block;
  }

  span {
    user-select: none;
  }
`;