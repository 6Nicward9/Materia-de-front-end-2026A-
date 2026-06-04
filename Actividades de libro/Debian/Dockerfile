FROM debian:bookworm-slim
MAINTAINER Omar Gamboa "omargamboares1@gmail.com" 
RUN apt-get update  && apt-get install -y  apache2 && rm -rf /var/lib/apt/list/*
COPY index.html /var/www/html/
CMD ["/usr/sbin/apache2ctl", "-D", "FOREGROUND"]