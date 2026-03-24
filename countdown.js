document.addEventListener('DOMContentLoaded', function() {
    let timer = null;
    const selectElement = document.getElementById('timezoneSelect');
    const timezones = Intl.supportedValuesOf('timeZone');
    const savedDate = localStorage.getItem('targetDateTime');
    const savedTimezone = localStorage.getItem('timezone');
    
    timezones.forEach(function(timezone){
        const option = document.createElement('option')
        option.value = timezone;
        option.textContent = timezone;
        selectElement.appendChild(option);
    })


    
    const startBtn = document.getElementById('startBtn');

    startBtn.addEventListener('click', function(){
        clearInterval(timer);
        const inputValue = document.getElementById('targetDateTime').value;
        const selectedTimezone = selectElement.value;
        localStorage.setItem('targetDateTime', inputValue);
        localStorage.setItem('timezone', selectedTimezone);
        const targetDate = new Date(inputValue);
        const offset = getTimezoneOffset(selectedTimezone, targetDate);
        const adjustedTarget = new Date(targetDate.getTime() + offset);
        
        timer = setInterval(function(){
            
            const now = Date.now();
            const diff = adjustedTarget - now;
            
            if (diff <= 0) {
                //vis 00:00:00:00 og stopp
                document.getElementById('days').textContent = '00';
                document.getElementById('hrs').textContent = '00';
                document.getElementById('min').textContent = '00';
                document.getElementById('sec').textContent = '00';
                clearInterval(timer);
                return;
            }

            const days = Math.floor(diff / (1000 * 60 * 60 * 24))
            const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((diff % (1000 * 60)) / 1000);

            document.getElementById('days').textContent = days;
            document.getElementById('hrs').textContent = hours;
            document.getElementById('min').textContent = minutes;
            document.getElementById('sec').textContent = seconds;
        }, 1000);
    });

    if (savedDate) {
        document.getElementById('targetDateTime').value = savedDate;
    }
    if (savedTimezone) {
        selectElement.value = savedTimezone;
    }
    if (savedDate && savedTimezone) {
        startBtn.click();
    }

    function getTimezoneOffset(timezone, date) {
        const utcDate = new Date(date.toLocaleString('en-US', { timeZone: 'UTC' }));
        const tzDate = new Date(date.toLocaleString('en-US', { timeZone: timezone }));
        return utcDate - tzDate;
    };
});