# DEV image for the APB-4707 full-loop proof. PB's build worker clones the merged commit and
# hands BuildKit that checkout, .git included, so the image records the exact commit it was
# built from. GET /build reports it; PB's DEPLOY station reads that as the build stamp.
FROM node:22-alpine
ARG BUILD_COMMIT=
WORKDIR /app
COPY . /src
RUN cp -r /src/package.json /src/src /app/ \
 && if [ -n "$BUILD_COMMIT" ]; then echo "$BUILD_COMMIT"; \
    elif [ -f /src/.git/HEAD ]; then cat /src/.git/HEAD; \
    else echo unknown; fi > /app/BUILD_COMMIT \
 && rm -rf /src
ENV PORT=3000
EXPOSE 3000
USER node
CMD ["node", "src/server.js"]
