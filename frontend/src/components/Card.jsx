const Card = ({ children, className = '', ...props }) => {
  return (
    <div className={`card ${className}`} {...props}>
      {children}
    </div>
  )
}

const CardHeader = ({ children, className = '' }) => {
  return <div className={`card-header ${className}`}>{children}</div>
}

const CardContent = ({ children, className = '' }) => {
  return <div className={`card-content ${className}`}>{children}</div>
}

const CardTitle = ({ children, className = '' }) => {
  return <h3 className={`card-title ${className}`}>{children}</h3>
}

const CardDescription = ({ children, className = '' }) => {
  return <p className={`card-description ${className}`}>{children}</p>
}

Card.Header = CardHeader
Card.Content = CardContent
Card.Title = CardTitle
Card.Description = CardDescription

export default Card
