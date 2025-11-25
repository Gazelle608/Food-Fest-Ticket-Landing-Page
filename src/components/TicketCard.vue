<template>
  <div 
    class="ticket-card" 
    :class="{ 
      'featured': ticket.featured, 
      'favorited': ticket.isFavorited,
      'unavailable': !ticket.available
    }"
    @mouseenter="isHovered = true"
    @mouseleave="isHovered = false"
  >
    <div class="card-header">
      <h3 class="tier-name">{{ ticket.name }}</h3>
      <div class="price">R{{ ticket.price }}</div>
      <button 
        class="favorite-btn" 
        @click="toggleFavorite"
        :aria-label="`${ticket.isFavorited ? 'Remove from' : 'Add to'} favorites`"
        :class="{ 'pulse': isFavoriting }"
      >
        <span class="heart">{{ ticket.isFavorited ? '❤️' : '🤍' }}</span>
      </button>
    </div>
    
    <p class="description">{{ ticket.description }}</p>
    
    <ul class="benefits">
      <li v-for="benefit in ticket.benefits" :key="benefit">
        {{ benefit }}
      </li>
    </ul>
    
    <button 
      class="cta-button" 
      :class="{ 'shake': isHovered && ticket.available }"
      :disabled="!ticket.available"
    >
      {{ ticket.available ? 'Buy Now' : 'Sold Out' }}
    </button>
    
    <div v-if="ticket.featured" class="featured-badge">
      <span class="badge-text">Most Popular</span>
      <span class="badge-sparkle">✨</span>
    </div>
    
    <div v-if="!ticket.available" class="sold-out-overlay">
      <span class="sold-out-text">Sold Out</span>
    </div>
  </div>
</template>

<script>
export default {
  name: 'TicketCard',
  props: {
    ticket: {
      type: Object,
      required: true
    }
  },
  emits: ['toggle-favorite'],
  data() {
    return {
      isHovered: false,
      isFavoriting: false
    }
  },
  methods: {
    toggleFavorite() {
      this.isFavoriting = true
      this.$emit('toggle-favorite', this.ticket.id)
      
      setTimeout(() => {
        this.isFavoriting = false
      }, 600)
    }
  }
}
</script>

<style scoped>
.ticket-card {
  background: var(--card-bg);
  border-radius: 16px;
  padding: 1.5rem;
  box-shadow: var(--card-shadow);
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  position: relative;
  border: 2px solid transparent;
  overflow: hidden;
}

.ticket-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, var(--primary), var(--secondary));
  transform: scaleX(0);
  transition: transform 0.3s ease;
}

.ticket-card:hover::before {
  transform: scaleX(1);
}

.ticket-card:hover {
  transform: translateY(-8px);
  box-shadow: var(--card-shadow-hover);
}

.ticket-card.featured {
  border-color: var(--featured);
  transform: scale(1.02);
  animation: glow 2s ease-in-out infinite alternate;
}

.ticket-card.featured:hover {
  transform: scale(1.05) translateY(-8px);
}

.ticket-card.favorited .favorite-btn {
  color: var(--heart-color);
}

.ticket-card.unavailable {
  opacity: 0.7;
  filter: grayscale(0.3);
}

.ticket-card.unavailable:hover {
  transform: none;
  cursor: not-allowed;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1rem;
  position: relative;
}

.tier-name {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
}

.price {
  font-size: 2rem;
  font-weight: 800;
  color: var(--primary);
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.1);
}

.favorite-btn {
  background: var(--bg-secondary);
  border: none;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  cursor: pointer;
  color: var(--text-secondary);
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.favorite-btn:hover {
  background: var(--bg-hover);
  transform: scale(1.1);
}

.favorite-btn.pulse {
  animation: pulse 0.6s ease;
}

.heart {
  font-size: 1.2rem;
  transition: transform 0.3s ease;
}

.favorite-btn:hover .heart {
  transform: scale(1.2);
}

.description {
  color: var(--text-secondary);
  margin-bottom: 1.5rem;
  line-height: 1.5;
}

.benefits {
  list-style: none;
  padding: 0;
  margin-bottom: 2rem;
}

.benefits li {
  padding: 0.5rem 0;
  border-bottom: 1px solid var(--border-color);
  position: relative;
  padding-left: 1.5rem;
  transition: padding-left 0.3s ease;
}

.benefits li:hover {
  padding-left: 2rem;
}

.benefits li:before {
  content: '✓';
  color: var(--success);
  position: absolute;
  left: 0;
  font-weight: bold;
  transition: transform 0.3s ease;
}

.benefits li:hover:before {
  transform: scale(1.2);
}

.cta-button {
  width: 100%;
  padding: 0.75rem;
  background: var(--primary);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.cta-button:hover {
  background: var(--primary-dark);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.cta-button:disabled {
  background: var(--disabled);
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

.cta-button.shake {
  animation: shake 0.5s ease;
}

.featured-badge {
  position: absolute;
  top: -10px;
  right: 20px;
  background: var(--featured);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  animation: bounce 2s ease-in-out infinite;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.badge-sparkle {
  animation: sparkle 1.5s ease-in-out infinite;
}

.sold-out-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 16px;
}

.sold-out-text {
  color: white;
  font-size: 1.5rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 2px;
  transform: rotate(-15deg);
  background: rgba(255, 255, 255, 0.1);
  padding: 1rem 2rem;
  border-radius: 8px;
  border: 2px solid white;
}

@keyframes glow {
  from {
    box-shadow: 0 0 20px rgba(255, 167, 38, 0.4);
  }
  to {
    box-shadow: 0 0 30px rgba(255, 167, 38, 0.8);
  }
}

@keyframes pulse {
  0% { transform: scale(1); }
  50% { transform: scale(1.3); }
  100% { transform: scale(1); }
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-5px); }
  75% { transform: translateX(5px); }
}

@keyframes sparkle {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.7; transform: scale(1.2); }
}
</style>