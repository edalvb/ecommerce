import React, { useState, useMemo } from 'react';
import PropTypes from 'prop-types';
import './ProductCard.css';

/** ProductCard: Tarjeta de producto responsiva y accesible */
const ProductCard = ({ product, onAdd, compact = false }) => {
  const { id, title, name, image, price, category, rating, description, inStock, stock } = product;

  // Variantes derivadas (mock si no viene del backend)
  const variants = useMemo(() => {
    if (product.variants && product.variants.length) return product.variants;
    if (/clothing/i.test(category || '')) return ['S', 'M', 'L', 'XL'];
    if (/electronics/i.test(category || '')) return ['Black', 'Silver'];
    if (/jewel/i.test(category || '')) return ['Std'];
    return ['Default'];
  }, [product, category]);

  const [selectedVariant, setSelectedVariant] = useState(variants[0]);

  const isOut = inStock === false || stock === 0 || (typeof stock === 'number' && stock <= 0) || (rating && typeof rating.count === 'number' && rating.count === 0);

  const baseTitle = title || name || '';
  const displayTitle = baseTitle.length > 60 ? baseTitle.substring(0,57) + '…' : baseTitle;

  return (
    <article className={`pcard ${compact ? 'pcard--compact' : ''}`} data-id={id}>
      <div className="pcard__media">
        <img src={image} alt={displayTitle} loading="lazy" className="pcard__img" />
        {isOut && <span className="pcard__badge pcard__badge--out">Sin stock</span>}
      </div>
      <div className="pcard__body">
        <h3 className="pcard__title" title={baseTitle}>{displayTitle}</h3>
        {description && <p className="pcard__desc">{description.length > 100 ? description.substring(0,97) + '…' : description}</p>}
        <div className="pcard__row">
          <span className="pcard__price">${price?.toFixed ? price.toFixed(2) : price}</span>
          <div className="pcard__variant">
            {variants.length > 1 ? (
              <select
                aria-label="Seleccionar variante"
                value={selectedVariant}
                onChange={(e) => setSelectedVariant(e.target.value)}
                className="pcard__select"
                disabled={isOut}
              >
                {variants.map(v => <option key={v} value={v}>{v}</option>)}
              </select>
            ) : (
              <span className="pcard__variantLabel" aria-label="Variante">{variants[0]}</span>
            )}
          </div>
        </div>
      </div>
      <div className="pcard__actions">
        <button className="pcard__btn" disabled={isOut} onClick={() => onAdd && onAdd(product, selectedVariant)}>
          {isOut ? 'Agotado' : 'Añadir al carrito'}
        </button>
      </div>
    </article>
  );
};

ProductCard.propTypes = {
  product: PropTypes.object.isRequired,
  onAdd: PropTypes.func,
  compact: PropTypes.bool
};

export default ProductCard;
