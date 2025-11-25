<template>
  <div id="app" :class="currentTheme">
    <HeaderSection />
    
    <main class="main-content">
      <div class="container">
        <div class="controls-section">
          <div class="filters">
            <div class="filter-group">
              <label for="type-filter">Filter by Type:</label>
              <select id="type-filter" v-model="filters.type" @change="applyFilters">
                <option value="all">All Types</option>
                <option value="basic">Basic</option>
                <option value="premium">Premium</option>
                <option value="vip">VIP</option>
              </select>
            </div>
            
            <div class="filter-group">
              <label for="availability-filter">Availability:</label>
              <select id="availability-filter" v-model="filters.availability" @change="applyFilters">
                <option value="all">All</option>
                <option value="available">Available Only</option>
                <option value="soldout">Sold Out</option>
              </select>
            </div>
            
            <div class="filter-group">
              <label for="price-range">Price Range: R{{ filters.priceRange[0] }} - R{{ filters.priceRange[1] }}</label>
              <input 
                type="range" 
                id="price-range"
                v-model="filters.priceRange[1]" 
                :min="minPrice" 
                :max="maxPrice"
                @input="applyFilters"
                class="price-slider"
              >
            </div>
          </div>
          
          <div class="sort-controls">
            <div class="sort-group">
              <label for="sort">Sort by:</label>
              <select id="sort" v-model="sortBy" @change="sortTickets">
                <option value="price">Price (Low to High)</option>
                <option value="price-desc">Price (High to Low)</option>
                <option value="name">Name (A-Z)</option>
                <option value="featured">Featured First</option>
              </select>
            </div>
            
            <button class="reset-filters" @click="resetFilters">
              Reset Filters
            </button>
          </div>
        </div>
        
        <div class="tickets-grid">
          <TicketCard
            v-for="ticket in tickets"
            :key="ticket.id"
            :ticket="ticket"
            @toggle-favorite="toggleFavorite"
          />
        </div>
        <div v-if="tickets?.length === 0" class="empty-state">
          <div class="empty-icon">🎫</div>
          <h3>No tickets found</h3>
          <p>Try adjusting your filters to see more options.</p>
          <button @click="resetFilters" class="reset-btn">Reset All Filters</button>
        </div>
        
        <div class="toast-container">
          <TransitionGroup name="toast">
            <div 
              v-for="toast in toasts" 
              :key="toast.id"
              class="toast" 
              :class="toast.type"
              @click="removeToast(toast.id)"
            >
              <span class="toast-icon">
                {{ getToastIcon(toast.type) }}
              </span>
              <span class="toast-message">{{ toast.message }}</span>
              <button class="toast-close" @click="removeToast(toast.id)">×</button>
            </div>
          </TransitionGroup>
        </div>
      </div>
    </main>
  </div>
</template>

<script>
import HeaderSection from './components/HeaderSection.vue'
import TicketCard from './components/TicketCard.vue'
import { ticketTiers } from './data/ticketData.js'
import { useToast } from './composables/useToast.js'
import { ref, computed, onMounted } from 'vue'

export default {
  name: 'App',
  components: {
    HeaderSection,
    TicketCard
  },
  setup() {
    const { toasts, showToast, removeToast } = useToast()
    const tickets = ref([...ticketTiers])
    const sortBy = ref('price')
    const currentTheme = ref('light')
    
    const filters = ref({
      type: 'all',
      availability: 'all',
      priceRange: [0, 250]
    })

    const minPrice = computed(() => {
      return Math.min(...tickets.value.map(t => t.price))
    })

    const maxPrice = computed(() => {
      return Math.max(...tickets.value.map(t => t.price))
    })

    const filteredTickets = computed(() => {
      let filtered = [...tickets.value]

      if (filters.value.type !== 'all') {
        filtered = filtered.filter(ticket => ticket.type === filters.value.type)
      }

      if (filters.value.availability === 'available') {
        filtered = filtered.filter(ticket => ticket.available)
      } else if (filters.value.availability === 'soldout') {
        filtered = filtered.filter(ticket => !ticket.available)
      }

      filtered = filtered.filter(ticket => 
        ticket.price >= filters.value.priceRange[0] && 
        ticket.price <= filters.value.priceRange[1]
      )

      switch (sortBy.value) {
        case 'price':
          filtered.sort((a, b) => a.price - b.price)
          break
        case 'price-desc':
          filtered.sort((a, b) => b.price - a.price)
          break
        case 'name':
          filtered.sort((a, b) => a.name.localeCompare(b.name))
          break
        case 'featured':
          filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
          break
      }

      return filtered
    })

    const toggleFavorite = (ticketId) => {
      const ticket = tickets.value.find(t => t.id === ticketId)
      if (ticket) {
        ticket.isFavorited = !ticket.isFavorited
        const action = ticket.isFavorited ? 'added to' : 'removed from'
        showToast(`${ticket.name} ${action} favorites`, 'success')
      }
    }

    const sortTickets = () => {
    }

    const applyFilters = () => {
    }

    const resetFilters = () => {
      filters.value = {
        type: 'all',
        availability: 'all',
        priceRange: [0, maxPrice.value]
      }
      sortBy.value = 'price'
      showToast('Filters reset', 'info')
    }

    const getToastIcon = (type) => {
      const icons = {
        success: '✅',
        error: '❌',
        warning: '⚠️',
        info: 'ℹ️'
      }
      return icons[type] || '💡'
    }

    onMounted(() => {
      filters.value.priceRange[1] = maxPrice.value
    })

    return {
      tickets: filteredTickets,
      sortBy,
      currentTheme,
      filters,
      minPrice,
      maxPrice,
      toasts,
      toggleFavorite,
      sortTickets,
      applyFilters,
      resetFilters,
      removeToast,
      getToastIcon
    }
  }
}
</script>

<style>
:root {
  --bg-primary: #f8f9fa;
  --bg-secondary: #ffffff;
  --bg-hover: #f5f5f5;
  --card-bg: #ffffff;
  
  --text-primary: #333333;
  --text-secondary: #666666;
  --text-inverse: #ffffff;
  
  --border-color: #e0e0e0;
  
  --primary: #ff6b6b;
  --primary-dark: #ff5252;
  --secondary: #ffa726;
  --featured: #ffa726;
  --success: #4caf50;
  --warning: #ff9800;
  --error: #f44336;
  --info: #2196f3;
  --disabled: #9e9e9e;
  --heart-color: #ff6b6b;
  
  --card-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  --card-shadow-hover: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.dark-theme {
  --bg-primary: #1a1a1a;
  --bg-secondary: #2d2d2d;
  --bg-hover: #3d3d3d;
  --card-bg: #2d2d2d;
  
  --text-primary: #ffffff;
  --text-secondary: #cccccc;
  --text-inverse: #1a1a1a;
  
  --border-color: #404040;
  
  --primary: #ff6b6b;
  --primary-dark: #ff5252;
  --secondary: #ffa726;
  --featured: #ffa726;
  --success: #4caf50;
  --warning: #ff9800;
  --error: #f44336;
  --info: #2196f3;
  --disabled: #666666;
  --heart-color: #ff6b6b;
  
  --card-shadow: 0 4px 6px rgba(0, 0, 0, 0.3);
  --card-shadow-hover: 0 8px 25px rgba(0, 0, 0, 0.5);
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;
}

html, body {
  background-color: var(--bg-primary);
  color: var(--text-primary);
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  line-height: 1.6;
  min-height: 100vh;
}

#app {
  background-color: var(--bg-primary);
  color: var(--text-primary);
  min-height: 100vh;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

.main-content {
  padding: 3rem 0;
  background-color: var(--bg-primary);
}

.controls-section {
  background: var(--bg-secondary);
  padding: 1.5rem;
  border-radius: 12px;
  margin-bottom: 2rem;
  box-shadow: var(--card-shadow);
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 2rem;
  align-items: end;
}

.filters {
  display: flex;
  gap: 2rem;
  flex-wrap: wrap;
}

.filter-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  min-width: 150px;
}

.filter-group label {
  font-weight: 600;
  font-size: 0.9rem;
  color: var(--text-secondary);
}

.filter-group select,
.filter-group input {
  padding: 0.5rem;
  border: 1px solid var(--border-color);
  border-radius: 6px;
  background: var(--bg-primary);
  color: var(--text-primary);
}

.price-slider {
  width: 200px;
}

.sort-controls {
  display: flex;
  gap: 1rem;
  align-items: end;
}

.sort-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.sort-group label {
  font-weight: 600;
  font-size: 0.9rem;
  color: var(--text-secondary);
}

.sort-group select {
  padding: 0.5rem;
  border: 1px solid var(--border-color);
  border-radius: 6px;
  background: var(--bg-primary);
  color: var(--text-primary);
}

.reset-filters {
  background: var(--text-secondary);
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.3s ease;
  white-space: nowrap;
}

.reset-filters:hover {
  background: var(--text-primary);
}

.tickets-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
}

.empty-state {
  text-align: center;
  padding: 4rem 2rem;
  color: var(--text-secondary);
  background: var(--bg-secondary);
  border-radius: 12px;
}

.empty-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
  opacity: 0.5;
}

.empty-state h3 {
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: var(--text-primary);
}

.empty-state p {
  margin-bottom: 2rem;
}

.reset-btn {
  background: var(--primary);
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  transition: background 0.3s ease;
}

.reset-btn:hover {
  background: var(--primary-dark);
}

.toast-container {
  position: fixed;
  top: 1rem;
  right: 1rem;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.toast {
  background: var(--bg-secondary);
  color: var(--text-primary);
  padding: 1rem;
  border-radius: 8px;
  box-shadow: var(--card-shadow-hover);
  display: flex;
  align-items: center;
  gap: 0.75rem;
  min-width: 300px;
  border-left: 4px solid var(--info);
  cursor: pointer;
  transition: transform 0.3s ease, opacity 0.3s ease;
}

.toast.success {
  border-left-color: var(--success);
}

.toast.error {
  border-left-color: var(--error);
}

.toast.warning {
  border-left-color: var(--warning);
}

.toast.info {
  border-left-color: var(--info);
}

.toast-icon {
  font-size: 1.2rem;
}

.toast-message {
  flex: 1;
  font-weight: 500;
}

.toast-close {
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: var(--text-secondary);
  padding: 0;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.toast-close:hover {
  color: var(--text-primary);
}

.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}

.toast-enter-from {
  opacity: 0;
  transform: translateX(100%);
}

.toast-leave-to {
  opacity: 0;
  transform: translateX(100%);
}

@media (max-width: 768px) {
  .controls-section {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
  
  .filters {
    gap: 1rem;
  }
  
  .filter-group {
    min-width: 100%;
  }
  
  .price-slider {
    width: 100%;
  }
  
  .sort-controls {
    flex-direction: column;
    align-items: stretch;
  }
  
  .tickets-grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
  
  .toast-container {
    left: 1rem;
    right: 1rem;
  }
  
  .toast {
    min-width: auto;
  }
}
</style>