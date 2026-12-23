(() => {
  // Preserve the exact case and spelling of the uploaded files on GitHub Pages.
  const files = {
    BasketballDrive: ['BasketballDrive_ori', 'Basketball_high_10', 'Basketball_medium_10', 'Basketball_low_10'],
    BQMall: ['BQMall_ori', 'BQMall_high_10', 'BQMall_Medium_10', 'BQMall_Low_10'],
    Johnny: ['Johnny_ori', 'Johhny_High_10', 'Johhny_Medium_10', 'Johhny_Low_10'],
    YachtRide: ['YachtRide_ori', 'YachtRide_High_10', 'YachtRide_Medium_10', 'YachtRide_Low_10']
  };
  document.querySelectorAll('.comparison').forEach(setup);

  function setup(demo) {
    const find = selector => demo.querySelector(selector);
    const scenes = [...demo.querySelectorAll('.scenes button')];
    const videos = [...demo.querySelectorAll('video')];
    const [master] = videos;
    const play = find('.play');
    const seek = find('[type=range]');
    const loop = find('[type=checkbox]');
    const status = find('[role=status]');
    const views = find('.views');
    const zoom = find('.zoom');
    const fps = 10;
    let running = false;
    let generation = 0;
    let animation;
    let resume = false;
    let finished = false;

    function display(time) {
      const frame = Math.min(+seek.max, Math.floor(time * fps + 0.0001));
      seek.value = frame;
      find('output').value = String(frame + 1).padStart(2, '0') + ' / 60';
    }

    function position(time) {
      videos.forEach(video => { video.currentTime = time; });
      display(time);
    }

    function pause() {
      generation++;
      running = false;
      cancelAnimationFrame(animation);
      videos.forEach(video => video.pause());
      play.textContent = '播放';
    }

    function tick() {
      const time = master.currentTime;
      display(time);
      for (const video of videos.slice(1)) {
        if (!video.seeking && Math.abs(video.currentTime - time) > 0.06) {
          video.currentTime = time;
        }
      }
      animation = requestAnimationFrame(tick);
    }

    async function start() {
      const id = ++generation;
      if (finished || master.ended || master.currentTime >= master.duration) position(0);
      finished = false;
      running = true;
      play.textContent = '暫停';
      status.textContent = '';
      try {
        await Promise.all(videos.map(video => video.play()));
        if (generation === id) tick();
      } catch {
        if (generation !== id) return;
        pause();
        status.textContent = '無法同步播放，請再按播放或切換場景。';
      }
    }

    master.onended = () => {
      if (!running || !master.ended) return;
      pause();
      if (loop.checked) {
        position(0);
        start();
      } else {
        finished = true;
        play.textContent = '重播';
        // Wait for the browser to finish processing the ended event.
        const id = generation;
        requestAnimationFrame(() => {
          if (generation === id && finished) position(+seek.max / fps);
        });
      }
    };
    play.onclick = () => {
      if (!running) return start();
      pause();
      position(+seek.value / fps);
    };
    seek.oninput = () => {
      finished = false;
      play.textContent = '播放';
      if (running) {
        resume = true;
        pause();
      }
      position(+seek.value / fps);
    };
    seek.onchange = () => {
      if (resume) start();
      resume = false;
    };

    function magnify(active, point = 'center') {
      views.classList.toggle('enlarged', active);
      views.style.setProperty('--point', point);
      zoom.setAttribute('aria-pressed', active);
      zoom.textContent = active ? '還原 1×' : '放大 3×';
    }
    zoom.onclick = () => magnify(!views.classList.contains('enlarged'));
    views.querySelectorAll('figure div').forEach(box => {
      box.onclick = event => magnify(true,
        100 * event.offsetX / box.clientWidth + '% ' + 100 * event.offsetY / box.clientHeight + '%');
    });

    function select(button) {
      pause();
      finished = false;
      resume = false;
      magnify(false);
      display(0);
      play.disabled = seek.disabled = true;
      status.textContent = '載入中…';
      scenes.forEach(item => item.setAttribute('aria-pressed', item === button));
      const names = files[button.textContent];
      videos.forEach((video, index) => {
        video.src = '../media/video_compression_demo/web/' + names[index] + '.mp4';
        video.load();
      });
    }
    videos.forEach(video => {
      video.onloadedmetadata = () => {
        if (videos.every(item => item.readyState >= 1 && !item.error)) {
          play.disabled = seek.disabled = false;
          status.textContent = '';
        }
      };
      video.onerror = () => {
        pause();
        play.disabled = seek.disabled = true;
        status.textContent = '影片載入失敗，請重新選取場景。';
      };
    });
    scenes.forEach(button => { button.onclick = () => select(button); });
    select(scenes[0]);
  }
})();
