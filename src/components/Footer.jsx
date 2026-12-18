function Footer(){
  return(
    <footer style={{
      display: 'flex',
      justifyContent: 'space-between',
      gap: '16px',
      padding: '22px clamp(24px, 5vw, 72px)',
      borderTop: '1px solid #d9d3c5',
      color: '#777363',
      fontSize: '13px'
    }}>
      <p style={{ margin: 0 }}>© 2026 Crumb & Co.</p>
      <p style={{ margin: 0 }}>Baked fresh every morning</p>
    </footer>
  )
}
export default Footer;