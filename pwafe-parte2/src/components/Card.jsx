import React, { useEffect, useRef } from 'react'
import PropTypes from 'prop-types'

export default function Card({ 
  title, 
  description, 
  icon: Icon, 
  children,
  variant = 'default',
  animate = true,
  iconSize = 'md',
  className = ''
}) {
  const cardRef = useRef(null)

  useEffect(() => {
    if (animate && cardRef.current) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            cardRef.current.classList.add('opacity-100', 'translate-y-0')
            observer.unobserve(entry.target)
          }
        },
        { threshold: 0.1 }
      )

      cardRef.current.classList.add('opacity-0', 'translate-y-4', 'transition-all', 'duration-700')
      observer.observe(cardRef.current)

      return () => observer.disconnect()
    }
  }, [animate])

  const variants = {
    default: 'bg-white hover:shadow-xl',
    primary: 'bg-blue-50 hover:bg-blue-100',
    secondary: 'bg-gray-50 hover:bg-gray-100',
    accent: 'bg-amber-50 hover:bg-amber-100'
  }

  const iconSizes = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-12 h-12'
  }

  return (
    <div 
      ref={cardRef}
      className={'rounded-lg shadow-lg p-6 transition-all duration-300 ' + variants[variant] + ' ' + className}
    >
      {Icon && (
        <div className={'mb-4 ' + (variant === 'default' ? 'text-blue-600' : 'text-current')}>
          <Icon className={iconSizes[iconSize]} />
        </div>
      )}
      
      <h3 className="text-xl font-semibold mb-3">{title}</h3>
      
      {description && (
        <p className="text-gray-600 mb-4 leading-relaxed">{description}</p>
      )}
      
      {children && (
        <div className="mt-4">
          {children}
        </div>
      )}
    </div>
  )
}

Card.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string,
  icon: PropTypes.elementType,
  children: PropTypes.node,
  variant: PropTypes.oneOf(['default', 'primary', 'secondary', 'accent']),
  animate: PropTypes.bool,
  iconSize: PropTypes.oneOf(['sm', 'md', 'lg']),
  className: PropTypes.string
}
