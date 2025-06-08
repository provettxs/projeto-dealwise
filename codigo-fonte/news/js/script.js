const defaultPurple = getComputedStyle(document.documentElement).getPropertyValue('--default-purple').trim();
const lightPurple = getComputedStyle(document.documentElement).getPropertyValue('--light-purple').trim();

const ctx1 = document.getElementById('graficoVendas').getContext('2d');
new Chart(ctx1, {
  type: 'line',
  data: {
    labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
    datasets: [
      {
        label: 'Com Marketing Digital (R$)',
        data: [700, 900, 1100, 1300, 1500, 1800],
        borderColor: defaultPurple,
        backgroundColor: defaultPurple,
        tension: 0.3,
        fill: false,
        pointRadius: 5,
        pointHoverRadius: 7
      },
      {
        label: 'Sem Marketing Digital (R$)',
        data: [400, 500, 450, 600, 700, 750],
        borderColor: lightPurple,
        backgroundColor: lightPurple,
        tension: 0.3,
        fill: false,
        pointRadius: 5,
        pointHoverRadius: 7
      }
    ]
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: '#fff'
        }
      },
      tooltip: {
        mode: 'index',
        intersect: false,
      }
    },
    scales: {
      x: {
        ticks: { color: '#fff' },
        grid: { color: '#444' }
      },
      y: {
        ticks: { color: '#fff' },
        grid: { color: '#444' }
      }
    }
  }
});


const ctx2 = document.getElementById('graficoCategorias').getContext('2d');
new Chart(ctx2, {
  type: 'bar',
  data: {
    labels: ['Eletrônicos', 'Roupas', 'Livros', 'Jogos', 'Outros'],
    datasets: [
      {
        label: 'Com Marketing Digital (Unidades)',
        data: [150, 120, 100, 130, 90],
        backgroundColor: defaultPurple
      },
      {
        label: 'Sem Marketing Digital (Unidades)',
        data: [90, 80, 70, 60, 40],
        backgroundColor: lightPurple
      }
    ]
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: '#fff'
        }
      },
      tooltip: {
        mode: 'index',
        intersect: false,
      }
    },
    scales: {
      x: {
        ticks: { color: '#fff' },
        grid: { color: '#444' }
      },
      y: {
        beginAtZero: true,
        ticks: { color: '#fff' },
        grid: { color: '#444' }
      }
    }
  }
});
