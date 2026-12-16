(function () {
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const STATE_CLASSES = ["is-hot", "is-ok", "is-down", "is-warn", "is-dim", "is-blocked"];

  function $(root, sel) {
    return root.querySelector(sel);
  }

  function $all(root, sel) {
    return Array.from(root.querySelectorAll(sel));
  }

  function wait(ms) {
    return new Promise(function (resolve) {
      window.setTimeout(resolve, ms);
    });
  }

  function stepDelay() {
    return motionQuery.matches ? 0 : 480;
  }

  function makeBus(root) {
    let generation = 0;
    const statusEl = $(root, "[data-role='status']");
    const logEl = $(root, "[data-role='log']");
    const initialStatus = statusEl.textContent;
    const nodes = $all(root, "[data-node]").map(function (el) {
      return { el: el, className: el.className, hidden: el.hidden };
    });
    const blobs = $all(root, "[data-restore]").map(function (el) {
      return {
        el: el,
        mode: el.getAttribute("data-restore"),
        html: el.innerHTML,
        text: el.textContent,
      };
    });
    const inputs = $all(root, "input").map(function (el) {
      return { el: el, value: el.value, min: el.min, max: el.max };
    });

    function clearStates() {
      $all(root, "[data-node]").forEach(function (el) {
        STATE_CLASSES.forEach(function (cls) {
          el.classList.remove(cls);
        });
      });
    }

    function mark(names, cls) {
      (names || []).forEach(function (name) {
        const el = root.querySelector('[data-node="' + name + '"]');
        if (el) el.classList.add(cls);
      });
    }

    function paint(step) {
      clearStates();
      (step.show || []).forEach(function (name) {
        const el = root.querySelector('[data-node="' + name + '"]');
        if (el) el.hidden = false;
      });
      (step.hide || []).forEach(function (name) {
        const el = root.querySelector('[data-node="' + name + '"]');
        if (el) el.hidden = true;
      });
      mark(step.hot, "is-hot");
      mark(step.ok, "is-ok");
      mark(step.down, "is-down");
      mark(step.warn, "is-warn");
      mark(step.dim, "is-dim");
      mark(step.blocked, "is-blocked");
      if (step.patch) step.patch();
      if (step.text) {
        const li = document.createElement("li");
        li.textContent = step.text;
        logEl.appendChild(li);
        logEl.scrollTop = logEl.scrollHeight;
      }
      if (step.status) statusEl.textContent = step.status;
    }

    return {
      paint: paint,
      restore: function () {
        generation += 1;
        nodes.forEach(function (item) {
          item.el.className = item.className;
          item.el.hidden = item.hidden;
        });
        blobs.forEach(function (item) {
          if (item.mode === "html") item.el.innerHTML = item.html;
          else item.el.textContent = item.text;
        });
        inputs.forEach(function (item) {
          item.el.min = item.min;
          item.el.max = item.max;
          item.el.value = item.value;
        });
        statusEl.textContent = initialStatus;
        root.removeAttribute("aria-busy");
      },
      run: async function (steps) {
        const mine = ++generation;
        logEl.replaceChildren();
        root.setAttribute("aria-busy", "true");
        try {
          for (let i = 0; i < steps.length; i += 1) {
            if (mine !== generation) return false;
            paint(steps[i]);
            await wait(stepDelay());
            if (mine !== generation) return false;
          }
          return true;
        } finally {
          if (mine === generation) root.removeAttribute("aria-busy");
        }
      },
    };
  }

  function money(cents) {
    return "$" + (cents / 100).toFixed(2);
  }

  const scenes = {
    monolith: function (root, bus) {
      const processLabel = $(root, "[data-role='process-label']");
      const dbMeta = $(root, "[data-role='db-meta']");
      return {
        place: function () {
          processLabel.textContent = "Single process";
          dbMeta.textContent = "one pool";
          return bus.run([
            {
              hot: ["client"],
              status: "The client calls the single URL for this application.",
              text: "Client → one URL",
            },
            {
              hot: ["process", "orders", "users", "products"],
              status: "Orders, users, and products share the process and the call stack.",
              text: "Orders, users, and products run in-process",
            },
            {
              hot: ["process", "orders", "users", "products", "db"],
              status: "The order, the profile touch, and the stock check commit in one database transaction.",
              text: "One database transaction",
            },
            {
              ok: ["client", "process", "orders", "users", "products", "db"],
              status: "The response comes back from the same process that did the work.",
              text: "Response leaves the same process",
            },
          ]);
        },
        crash: function () {
          return bus.run([
            {
              hot: ["products"],
              ok: ["process", "orders", "users"],
              status: "A defect throws inside the products module.",
              text: "Products throws",
            },
            {
              down: ["client", "process", "orders", "users", "products"],
              dim: ["db"],
              status: "The process exits, so orders and users stop with products. They share one runtime.",
              text: "Process exit takes every module",
            },
          ]);
        },
        scale: function () {
          return bus.run([
            {
              ok: ["process", "orders", "users", "products"],
              warn: ["db"],
              hot: ["client"],
              patch: function () {
                processLabel.textContent = "2 replicas · every module copied";
                dbMeta.textContent = "pools × 2";
              },
              status: "A second replica starts with orders, users, and products inside it. The database now serves two pools.",
              text: "Scale-out copies the whole deployable",
            },
          ]);
        },
        deploy: function () {
          processLabel.textContent = "Single process";
          dbMeta.textContent = "one pool";
          return bus.run([
            {
              warn: ["process", "orders", "users", "products"],
              dim: ["client", "db"],
              status: "The pipeline restarts the only artifact.",
              text: "Deploy restarts every module",
            },
            {
              ok: ["client", "process", "orders", "users", "products", "db"],
              status: "Traffic returns after every module is back on the same artifact.",
              text: "One rollback covers the whole application",
            },
          ]);
        },
      };
    },

    "modular-monolith": function (root, bus) {
      const label = $(root, "[data-role='process-label']");
      return {
        api: function () {
          label.textContent = "One deployable";
          return bus.run([
            {
              hot: ["orders"],
              dim: ["internals", "remote"],
              hide: ["remote"],
              status: "Orders needs a catalog fact.",
              text: "Orders calls catalog",
            },
            {
              hot: ["orders", "catalog"],
              ok: ["process"],
              dim: ["internals"],
              hide: ["remote"],
              status: "The call stays in-process and uses catalog’s public API. The repository stays inside the module.",
              text: "Public API allowed",
            },
          ]);
        },
        internals: function () {
          return bus.run([
            {
              hot: ["orders"],
              blocked: ["internals"],
              warn: ["catalog"],
              hide: ["remote"],
              status: "Orders imports catalog’s repository.",
              text: "Import of catalog internals",
            },
            {
              blocked: ["internals"],
              warn: ["orders", "catalog", "process"],
              hide: ["remote"],
              status: "The architecture test fails the build. Catalog’s repository is outside the public API.",
              text: "CI rejects the import",
            },
          ]);
        },
        deploy: function () {
          label.textContent = "One deployable";
          return bus.run([
            {
              warn: ["process", "orders", "catalog"],
              dim: ["internals"],
              hide: ["remote"],
              status: "One pipeline rebuilds the single deployable.",
              text: "Shared release",
            },
            {
              ok: ["process", "orders", "catalog"],
              dim: ["internals"],
              hide: ["remote"],
              status: "Modules are separate in code and still restart together.",
              text: "One process comes back",
            },
          ]);
        },
        extract: function () {
          label.textContent = "Orders deployable";
          return bus.run([
            {
              ok: ["process", "orders"],
              hot: ["remote"],
              show: ["remote"],
              dim: ["catalog", "internals"],
              status: "Catalog’s public API is now an HTTP boundary. Orders stays in the original deployable.",
              text: "Catalog extracted behind its public API",
            },
          ]);
        },
      };
    },

    microservices: function (root, bus) {
      const catalogMeta = $(root, "[data-role='catalog-meta']");
      return {
        checkout: function () {
          catalogMeta.textContent = "1 instance · own schema";
          return bus.run([
            { hot: ["gateway"], status: "The edge receives checkout.", text: "Gateway accepts checkout" },
            { hot: ["gateway", "orders", "ordersdb"], status: "Orders owns its schema and records the order.", text: "Orders + orders database" },
            { hot: ["orders", "catalog", "catalogdb"], status: "Orders calls catalog over the network.", text: "Network hop to catalog" },
            {
              ok: ["gateway", "orders", "ordersdb", "catalog", "catalogdb", "payments", "paymentsdb"],
              status: "Payments takes the charge on its own data. Three services, three schemas, three hops.",
              text: "Payments completes on its own database",
            },
          ]);
        },
        deploy: function () {
          return bus.run([
            {
              warn: ["orders"],
              ok: ["gateway", "catalog", "payments"],
              status: "The orders pipeline is rolling. Catalog and payments keep their current versions.",
              text: "Orders deploy starts",
            },
            {
              ok: ["gateway", "orders", "ordersdb", "catalog", "catalogdb", "payments", "paymentsdb"],
              status: "Orders shipped alone. The other services did not join a release train.",
              text: "Catalog and payments stayed up",
            },
          ]);
        },
        kill: function () {
          return bus.run([
            {
              down: ["catalog", "catalogdb"],
              warn: ["gateway", "orders"],
              ok: ["payments", "paymentsdb"],
              status: "Catalog stops answering. Orders can degrade checkout. Payments keeps serving its own calls.",
              text: "Catalog failure stays with catalog",
            },
          ]);
        },
        scale: function () {
          return bus.run([
            {
              hot: ["catalog", "catalogdb"],
              ok: ["gateway", "orders", "ordersdb", "payments", "paymentsdb"],
              patch: function () {
                catalogMeta.textContent = "3 instances · own schema";
              },
              status: "Catalog takes the extra read traffic. Orders and payments stay at one instance.",
              text: "Catalog scaled on its own",
            },
          ]);
        },
      };
    },

    soa: function (_root, bus) {
      return {
        place: function () {
          return bus.run([
            { hot: ["portal"], status: "The portal asks for a booking.", text: "Portal request" },
            { hot: ["portal", "bus"], status: "The service bus routes the call and applies the shared contract.", text: "Bus routes and mediates" },
            {
              ok: ["portal", "partner", "bus", "booking", "rating", "status"],
              status: "Booking, rating, and status stay coarse services behind the bus. The portal reaches them through that one integration.",
              text: "Coarse services answer through the bus",
            },
          ]);
        },
        bypass: function () {
          return bus.run([
            {
              warn: ["portal", "booking", "rating", "status"],
              dim: ["bus", "partner"],
              status: "The portal now dials each backend itself. Every new caller adds another point-to-point contract.",
              text: "Point-to-point lines appear",
            },
          ]);
        },
        bridge: function () {
          return bus.run([
            { hot: ["partner"], status: "A partner still sends SOAP.", text: "Partner payload is SOAP" },
            { hot: ["partner", "bus"], status: "The bus translates that payload.", text: "Bus translates SOAP → JSON" },
            {
              ok: ["partner", "bus", "portal"],
              dim: ["booking", "rating", "status"],
              status: "The portal still receives JSON. Protocol differences stay at the bus.",
              text: "Portal receives JSON",
            },
          ]);
        },
      };
    },

    eda: function (root, bus) {
      const inventoryLag = $(root, "[data-role='lag-inventory']");
      const billingLag = $(root, "[data-role='lag-billing']");
      const notifyLag = $(root, "[data-role='lag-notify']");
      function clearLag() {
        inventoryLag.textContent = "consumer";
        billingLag.textContent = "consumer";
        notifyLag.textContent = "consumer";
      }
      return {
        place: function () {
          clearLag();
          return bus.run([
            {
              hot: ["orders"],
              hide: ["analytics"],
              status: "The order is committed locally.",
              text: "Order committed",
            },
            {
              hot: ["orders", "broker"],
              hide: ["analytics"],
              status: "Orders publishes order.placed and returns. Billing, inventory, and notifications pick the event up on their own.",
              text: "order.placed appended to the topic",
            },
            {
              ok: ["orders", "broker", "inventory", "billing", "notify"],
              hide: ["analytics"],
              status: "Inventory, billing, and notifications each read the topic on their own.",
              text: "Consumers handle the event independently",
            },
          ]);
        },
        subscribe: function () {
          clearLag();
          return bus.run([
            {
              ok: ["orders", "broker"],
              hot: ["analytics"],
              show: ["analytics"],
              status: "Analytics subscribes to order.placed. The orders service keeps the same publish path.",
              text: "New subscriber, same topic",
            },
          ]);
        },
        broker: function () {
          clearLag();
          return bus.run([
            {
              down: ["broker"],
              warn: ["orders"],
              dim: ["inventory", "billing", "notify", "analytics"],
              show: ["analytics"],
              status: "The broker is down. Orders keeps the event in an outbox and publishes when the broker returns. Consumers are idle, not half-updated.",
              text: "Outbox holds the unpublished event",
            },
          ]);
        },
        lag: function () {
          return bus.run([
            {
              ok: ["orders", "broker", "inventory"],
              warn: ["billing", "notify"],
              show: ["analytics"],
              dim: ["analytics"],
              patch: function () {
                inventoryLag.textContent = "lag 0";
                billingLag.textContent = "lag 40";
                notifyLag.textContent = "lag 200";
              },
              status: "Inventory is caught up. Billing and notifications are still working through earlier events. Orders has already finished.",
              text: "Consumers move at their own pace",
            },
          ]);
        },
      };
    },

    hexagonal: function (_root, bus) {
      return {
        http: function () {
          return bus.run([
            { hot: ["http"], dim: ["cli", "tests", "memory"], status: "An HTTP adapter receives the call.", text: "Driving adapter: HTTP" },
            { hot: ["http", "portin", "core"], dim: ["cli", "tests", "memory"], status: "The adapter calls the driving port with a plain input model. The use case stays the same for every driver.", text: "Driving port → place-order use case" },
            {
              ok: ["http", "portin", "core", "portout", "postgres"],
              dim: ["cli", "tests", "memory"],
              status: "The use case stores through the driven port. Postgres is one adapter behind that port.",
              text: "Driven port → Postgres adapter",
            },
          ]);
        },
        cli: function () {
          return bus.run([
            {
              hot: ["cli", "portin", "core", "portout", "postgres"],
              dim: ["http", "tests", "memory"],
              status: "The CLI adapter calls the same port and the same use case. The core did not grow a second workflow.",
              text: "CLI adapter, same use case",
            },
          ]);
        },
        test: function () {
          return bus.run([
            {
              hot: ["tests", "portin", "core", "portout", "memory"],
              dim: ["http", "cli", "postgres"],
              status: "The test double sits in the driven port. The use case runs with no database and no web server.",
              text: "Test double replaces Postgres",
            },
          ]);
        },
        swap: function () {
          return bus.run([
            {
              ok: ["http", "portin", "core", "portout", "memory"],
              dim: ["cli", "tests", "postgres"],
              status: "The in-memory adapter now fulfills the driven port. Place-order still depends on the port, not on Postgres.",
              text: "Database adapter swapped",
            },
          ]);
        },
      };
    },

    clean: function (_root, bus) {
      return {
        request: function () {
          return bus.run([
            { hot: ["frameworks"], status: "A web framework receives the HTTP request in the outer ring.", text: "Frameworks and drivers" },
            { hot: ["adapters"], status: "An interface adapter maps that request into a use-case input model.", text: "Interface adapters" },
            { hot: ["usecases"], status: "The use case orchestrates the work. Its source depends inward.", text: "Use case interactor" },
            {
              ok: ["frameworks", "adapters", "usecases", "entities"],
              status: "Entities hold the business rules. Every source dependency on this path points toward them.",
              text: "Entities at the center",
            },
          ]);
        },
        illegal: function () {
          return bus.run([
            {
              blocked: ["entities", "frameworks"],
              dim: ["adapters", "usecases"],
              status: "The dependency rule stops an entity from importing the web framework. Inner policy stays unaware of outer tools.",
              text: "Outward dependency rejected",
            },
          ]);
        },
        test: function () {
          return bus.run([
            {
              hot: ["usecases", "entities"],
              dim: ["frameworks", "adapters"],
              status: "The use case runs with an in-memory gateway. The web framework and the database driver are outside this test.",
              text: "Use case tested without the framework",
            },
          ]);
        },
      };
    },

    onion: function (_root, bus) {
      return {
        invoice: function () {
          return bus.run([
            { hot: ["infra"], status: "HTTP and the database driver live in the outer infrastructure ring.", text: "Infrastructure receives the call" },
            { hot: ["application"], status: "The application service loads aggregates, opens the transaction, and calls ports.", text: "Application service owns the transaction" },
            { hot: ["services"], status: "A domain service calculates proration. It performs no I/O.", text: "Domain service, no I/O" },
            {
              ok: ["infra", "application", "services", "model"],
              status: "The domain model at the center decides invoice state. Dependencies point inward toward that model.",
              text: "Domain model decides",
            },
          ]);
        },
        illegal: function () {
          return bus.run([
            {
              blocked: ["model", "infra"],
              dim: ["application", "services"],
              status: "The domain model does not open a SQL connection. Persistence is an outer adapter behind a repository port.",
              text: "Domain → SQL rejected",
            },
          ]);
        },
        test: function () {
          return bus.run([
            {
              hot: ["application", "services", "model"],
              dim: ["infra"],
              status: "Application and domain run with repository doubles. Infrastructure stays out of the test process.",
              text: "Inner rings run without infrastructure",
            },
          ]);
        },
      };
    },

    cqrs: function (root, bus) {
      const writeEl = $(root, "[data-role='write-view']");
      const readEl = $(root, "[data-role='read-view']");
      let write = { price: 2400, published: false, version: 0 };
      let read = null;

      function writeText() {
        return (
          "sku          SKU-14\n" +
          "price_cents  " + write.price + "\n" +
          "published    " + write.published + "\n" +
          "version      " + write.version
        );
      }

      function readText() {
        if (!read) return "(no projection yet)";
        return (
          "title      Wool coat\n" +
          "price      " + money(read.price) + "\n" +
          "available  " + (read.published ? "yes" : "no") + "\n" +
          "version    " + read.version
        );
      }

      function draw() {
        writeEl.textContent = writeText();
        readEl.textContent = readText();
      }

      return {
        reset: function () {
          write = { price: 2400, published: false, version: 0 };
          read = null;
        },
        publish: function () {
          write.published = true;
          write.version += 1;
          return bus.run([
            {
              hot: ["command", "write"],
              dim: ["query", "read", "projector"],
              patch: draw,
              status: "PublishProduct lands on the normalized write model.",
              text: "Command updates the write model to version " + write.version,
            },
            {
              hot: ["write"],
              warn: ["read"],
              dim: ["query", "projector", "command"],
              patch: draw,
              status: "The read model is still the previous projection. Commands do not reshape the screen view.",
              text: "Read model left untouched",
            },
          ]);
        },
        price: function () {
          write.price = 1899;
          write.version += 1;
          const behind = read && read.version !== write.version;
          return bus.run([
            {
              hot: ["command", "write"],
              warn: behind ? ["read"] : [],
              dim: ["query", "projector"],
              patch: draw,
              status: "UpdatePrice changes cents on the write model. The shopper view still shows the last projection.",
              text: "Write model version " + write.version + " · price " + write.price,
            },
          ]);
        },
        project: function () {
          read = { price: write.price, published: write.published, version: write.version };
          return bus.run([
            {
              hot: ["projector", "write", "read"],
              dim: ["command", "query"],
              patch: draw,
              status: "The projector builds a screen-shaped row: a title, a display price, and an availability flag.",
              text: "Projection caught up to version " + read.version,
            },
          ]);
        },
        query: function () {
          if (!read) {
            return bus.run([
              {
                hot: ["query"],
                warn: ["read"],
                dim: ["command", "write", "projector"],
                patch: draw,
                status: "The query finds an empty read model. Project the write model before shoppers can see the product.",
                text: "Query missed · nothing projected",
              },
            ]);
          }
          if (read.version !== write.version) {
            return bus.run([
              {
                hot: ["query", "read"],
                warn: ["read"],
                dim: ["command", "write", "projector"],
                patch: draw,
                status: "The query answers from the read model at version " + read.version + " while the write model is at version " + write.version + ".",
                text: "Stale read · projection behind",
              },
            ]);
          }
          return bus.run([
            {
              ok: ["query", "read"],
              dim: ["command", "write", "projector"],
              patch: draw,
              status: "The query reads the denormalized view shaped for this screen, at the same version as the write model.",
              text: "Query served from the read model",
            },
          ]);
        },
      };
    },

    "event-sourcing": function (root, bus) {
      const stream = $(root, "[data-role='stream']");
      const nameEl = $(root, "[data-role='state-name']");
      const metaEl = $(root, "[data-role='state-meta']");
      const projEl = $(root, "[data-role='proj-meta']");
      const slider = $(root, "[data-role='replay']");
      let events = [];

      function fold(list) {
        let status = "No order";
        let note = "";
        list.forEach(function (event) {
          if (event.type === "OrderPlaced") status = "PLACED";
          if (event.type === "PaymentConfirmed") status = "PAID";
          if (event.type === "OrderShipped") status = "SHIPPED";
          if (event.type === "ShipmentCorrected") note = event.detail;
        });
        return { status: status, note: note };
      }

      function render(count) {
        const shown = events.slice(0, count);
        const state = fold(shown);
        slider.max = String(events.length);
        slider.value = String(count);
        if (!events.length) {
          stream.innerHTML = "<li>No events yet</li>";
        } else {
          stream.innerHTML = events
            .map(function (event, index) {
              const future = index >= count ? " is-future" : "";
              return "<li class=\"" + future.trim() + "\">" + (index + 1) + " " + event.type + "</li>";
            })
            .join("");
        }
        nameEl.textContent = state.status;
        metaEl.textContent = state.note || "folded from the log";
        projEl.textContent = count ? "projection shows " + state.status : "projection follows the fold";
      }

      function has(type) {
        return events.some(function (event) {
          return event.type === type;
        });
      }

      async function append(event, text, status) {
        events.push(event);
        render(events.length);
        await bus.run([
          {
            hot: ["command", "store"],
            status: status,
            text: text,
            patch: function () {
              render(events.length);
            },
          },
          {
            ok: ["store", "state", "projection"],
            status: "Current state is " + fold(events).status + ", computed by replaying " + events.length + " event" + (events.length === 1 ? "" : "s") + ". The log was appended, not updated in place.",
            text: "State folded from the stream",
            patch: function () {
              render(events.length);
            },
          },
        ]);
      }

      slider.addEventListener("input", function () {
        const count = Number(slider.value);
        render(count);
        const state = fold(events.slice(0, count));
        $(root, "[data-role='status']").textContent =
          "Replay through event " + count + " of " + events.length + ". Derived status: " + state.status + ". Later events remain in the log.";
      });

      return {
        reset: function () {
          events = [];
        },
        place: function () {
          if (has("OrderPlaced")) {
            return bus.run([{ warn: ["command"], status: "This order already has OrderPlaced. Append a new fact instead of editing that event.", text: "Duplicate place rejected" }]);
          }
          return append({ type: "OrderPlaced" }, "Append OrderPlaced", "The handler appends OrderPlaced as a new fact. Current status will be folded from the stream.");
        },
        pay: function () {
          if (!has("OrderPlaced") || has("PaymentConfirmed")) {
            return bus.run([{ warn: ["command"], status: "PaymentConfirmed belongs after a single OrderPlaced.", text: "Command rejected by the aggregate" }]);
          }
          return append({ type: "PaymentConfirmed" }, "Append PaymentConfirmed", "PaymentConfirmed is the next fact in the stream.");
        },
        ship: function () {
          if (!has("PaymentConfirmed") || has("OrderShipped")) {
            return bus.run([{ warn: ["command"], status: "OrderShipped belongs after PaymentConfirmed.", text: "Command rejected by the aggregate" }]);
          }
          return append({ type: "OrderShipped" }, "Append OrderShipped", "OrderShipped is appended. The earlier events stay exactly as written.");
        },
        correct: function () {
          if (!has("OrderShipped")) {
            return bus.run([{ warn: ["command"], status: "A correction is a new event. Ship the order before recording ShipmentCorrected.", text: "Nothing shipped to correct" }]);
          }
          return append(
            { type: "ShipmentCorrected", detail: "carrier changed" },
            "Append ShipmentCorrected",
            "The shipped event stays in the log. ShipmentCorrected records the change."
          );
        },
      };
    },

    serverless: function (root, bus) {
      const meter = $(root, "[data-role='meter']");
      let billed = 0;
      let warm = 0;

      function capacity(count) {
        for (let i = 1; i <= 8; i += 1) {
          const el = root.querySelector('[data-node="fn' + i + '"]');
          el.hidden = i > count;
        }
        root.querySelector('[data-node="zero"]').hidden = count !== 0;
        meter.textContent = "Billed invocations: " + billed + ". Idle minutes billed: 0.";
      }

      function names(count) {
        const list = [];
        for (let i = 1; i <= count; i += 1) list.push("fn" + i);
        return list;
      }

      return {
        reset: function () {
          billed = 0;
          warm = 0;
        },
        one: function () {
          const cold = warm === 0;
          billed += 1;
          warm = 1;
          const steps = [];
          if (cold) {
            steps.push({
              warn: ["fn1"],
              hide: names(8).slice(1),
              show: ["fn1"],
              patch: function () {
                capacity(1);
                root.querySelector('[data-node="fn1"]').classList.add("is-warn");
              },
              status: "The platform starts a fresh instance. This invocation pays a cold start before the handler runs.",
              text: "Cold start",
            });
          }
          steps.push({
            ok: ["fn1"],
            show: ["fn1"],
            hide: ["zero"].concat(names(8).slice(1)),
            patch: function () {
              capacity(1);
            },
            status: "One invocation ran in isolation. The bill gained that call, not a reserved server hour.",
            text: "Invocation billed",
          });
          return bus.run(steps);
        },
        burst: function () {
          billed += 8;
          warm = 8;
          return bus.run([
            {
              hot: names(8),
              show: names(8),
              hide: ["zero"],
              patch: function () {
                capacity(8);
              },
              status: "Eight isolated invocations run at once. The platform added instances for the spike.",
              text: "Spike covered by more instances",
            },
          ]);
        },
        idle: function () {
          warm = 0;
          return bus.run([
            {
              dim: ["zero"],
              show: ["zero"],
              hide: names(8),
              patch: function () {
                capacity(0);
              },
              status: "Instances are gone. The invocation count stays where it was, because idle minutes are not billed.",
              text: "Scaled to zero",
            },
          ]);
        },
        timeout: function () {
          billed += 1;
          warm = 1;
          return bus.run([
            {
              warn: ["fn1"],
              show: ["fn1"],
              hide: ["zero"].concat(names(8).slice(1)),
              patch: function () {
                capacity(1);
              },
              status: "The handler is still running as the platform's time limit approaches.",
              text: "Long invocation",
            },
            {
              down: ["fn1"],
              show: ["fn1"],
              hide: ["zero"].concat(names(8).slice(1)),
              patch: function () {
                capacity(1);
              },
              status: "The platform stopped this invocation at the time limit. That call is still billed for the time it ran. Nothing in the same process resumes it.",
              text: "Time limit reached",
            },
          ]);
        },
      };
    },

    p2p: function (root, bus) {
      const routeEl = $(root, "[data-role='route']");
      const graph = {
        a: ["b", "c"],
        b: ["a", "d"],
        c: ["a", "e"],
        d: ["b", "f"],
        e: ["c", "f"],
        f: ["d", "e"],
      };
      let down = new Set();
      let cut = new Set();

      function edgeKey(left, right) {
        return [left, right].sort().join("-");
      }

      function findPath(from, to) {
        const queue = [[from]];
        const seen = new Set([from]);
        while (queue.length) {
          const path = queue.shift();
          const current = path[path.length - 1];
          if (current === to) return path;
          graph[current].forEach(function (next) {
            if (down.has(next) || seen.has(next) || cut.has(edgeKey(current, next))) return;
            seen.add(next);
            queue.push(path.concat(next));
          });
        }
        return null;
      }

      function describe(path) {
        routeEl.textContent = path
          ? "Path " + path.map(function (id) { return id.toUpperCase(); }).join(" → ")
          : "No path across the overlay";
      }

      async function walk(path, doneStatus) {
        const steps = path.map(function (id, index) {
          return {
            hot: path.slice(0, index + 1),
            down: Array.from(down),
            dim: Array.from(cut.size ? ["d", "e", "f"] : []).filter(function (peer) {
              return path.indexOf(peer) === -1 && !down.has(peer);
            }),
            patch: function () {
              describe(path);
            },
            status: index === path.length - 1 ? doneStatus : "Peer " + id.toUpperCase() + " forwards the message to a neighbor.",
            text: "Hop " + id.toUpperCase(),
          };
        });
        await bus.run(steps);
      }

      return {
        reset: function () {
          down = new Set();
          cut = new Set();
        },
        send: async function () {
          const path = findPath("a", "e");
          if (!path) {
            routeEl.textContent = "No path across the overlay";
            await bus.run([
              {
                warn: ["a", "b", "c"],
                dim: ["d", "e", "f"],
                down: Array.from(down),
                status: "A still reaches B and C. E is on the other side of the split, and no central peer exists to bridge it.",
                text: "Delivery stopped at the partition",
              },
            ]);
            return;
          }
          const viaC = path.indexOf("c") !== -1;
          await walk(
            path,
            viaC
              ? "A reached E through neighboring peers. No coordinator sat on the path."
              : "C is out. A reached E the long way around, still with no coordinator."
          );
        },
        kill: async function () {
          down.add("c");
          cut = new Set();
          const path = findPath("a", "e");
          await walk(path, "Peer C is gone. The remaining peers forward around it.");
        },
        split: async function () {
          down = new Set();
          cut = new Set([edgeKey("b", "d"), edgeKey("c", "e")]);
          routeEl.textContent = "Overlay cut between the two halves";
          await bus.run([
            {
              warn: ["a", "b", "c"],
              dim: ["d", "e", "f"],
              patch: function () {
                routeEl.textContent = "No path from A to E";
              },
              status: "The overlay is split. A, B, and C can still talk. D, E, and F can still talk. Neither half has a leader that heals the cut.",
              text: "Partition with no coordinator to elect",
            },
          ]);
        },
      };
    },

    "data-mesh": function (root, bus) {
      const contract = $(root, "[data-role='contract']");
      const catalog = $(root, "[data-role='catalog-meta']");
      return {
        read: function () {
          contract.textContent = "contract v1 · owned by orders";
          catalog.textContent = "discovers v1";
          return bus.run([
            { hot: ["consumer"], status: "An analyst asks for shipment schedules.", text: "Consumer request" },
            { hot: ["consumer", "catalog"], status: "The catalog resolves the orders data product and its contract.", text: "Catalog lookup" },
            {
              ok: ["consumer", "catalog", "orders", "platform"],
              dim: ["customers", "fulfillment", "raw"],
              status: "Orders owns the product: schema version, freshness, and quality. The platform supplies the pipeline that serves it.",
              text: "Orders data product served",
            },
          ]);
        },
        contract: function () {
          return bus.run([
            {
              hot: ["orders"],
              dim: ["raw", "customers", "fulfillment"],
              patch: function () {
                contract.textContent = "contract v2 · owned by orders";
              },
              status: "The orders domain publishes a new schema version.",
              text: "Owner publishes contract v2",
            },
            {
              ok: ["orders", "catalog", "consumer", "platform"],
              dim: ["raw"],
              patch: function () {
                contract.textContent = "contract v2 · owned by orders";
                catalog.textContent = "discovers v2";
              },
              status: "The catalog now offers v2. Consumers learn about the change from the product contract.",
              text: "Catalog lists v2",
            },
          ]);
        },
        raw: function () {
          contract.textContent = "contract v1 · owned by orders";
          catalog.textContent = "bypassed";
          return bus.run([
            {
              warn: ["consumer", "raw"],
              dim: ["catalog", "orders", "customers", "fulfillment", "platform"],
              status: "The consumer reads a raw table extract. That extract has no domain owner, no freshness promise, and no schema version.",
              text: "Raw extract skips the data product",
            },
          ]);
        },
      };
    },

    "space-based": function (root, bus) {
      const writer = $(root, "[data-role='writer-meta']");
      return {
        match: function () {
          writer.textContent = "async, after the response";
          return bus.run([
            { hot: ["messaging"], dim: ["database", "writer"], status: "The messaging grid hands the request to a free processing unit.", text: "Messaging grid routes" },
            {
              hot: ["messaging", "pu1", "space"],
              dim: ["database", "writer", "pu2", "pu3"],
              hide: ["pu4"],
              status: "The processing unit reads and writes replicated memory in the data grid, then answers.",
              text: "Processing unit uses the data grid",
            },
            {
              ok: ["pu1", "space", "messaging"],
              dim: ["database"],
              hot: ["writer"],
              hide: ["pu4"],
              patch: function () {
                writer.textContent = "draining the completed match";
              },
              status: "The caller already has a result. A data writer drains that match to the system of record afterward.",
              text: "Database write is asynchronous",
            },
          ]);
        },
        spike: function () {
          return bus.run([
            {
              hot: ["messaging", "pu1", "pu2", "pu3", "space"],
              dim: ["database", "writer"],
              hide: ["pu4"],
              status: "Every processing unit holds the hot tuples. The crowd does not queue on one database connection.",
              text: "Processing grid absorbs the spike",
            },
          ]);
        },
        slow: function () {
          writer.textContent = "waiting on the database";
          return bus.run([
            {
              warn: ["database", "writer"],
              ok: ["messaging", "pu1", "pu2", "pu3", "space"],
              hide: ["pu4"],
              status: "The system of record is slow. Matching still finishes from the data grid. The writer drains when the database recovers.",
              text: "Slow database stays off the request path",
            },
          ]);
        },
        add: function () {
          return bus.run([
            {
              hot: ["pu4", "space", "pu1"],
              ok: ["messaging", "pu2", "pu3"],
              show: ["pu4"],
              dim: ["database"],
              status: "A new processing unit joins and replicates the in-memory space, then takes traffic.",
              text: "Processing unit added",
            },
          ]);
        },
      };
    },
  };

  function bind(root) {
    const scene = scenes[root.getAttribute("data-demo")];
    if (!scene) return;
    const bus = makeBus(root);
    const api = scene(root, bus);
    root.addEventListener("click", function (event) {
      const button = event.target.closest("button[data-action]");
      if (!button || !root.contains(button)) return;
      const action = button.getAttribute("data-action");
      $all(root, "button[data-action]").forEach(function (item) {
        item.setAttribute("aria-pressed", item === button && action !== "reset" ? "true" : "false");
      });
      if (action === "reset") {
        if (api.reset) api.reset();
        bus.restore();
        return;
      }
      if (api[action]) api[action]();
    });
  }

  document.querySelectorAll(".arch-demo").forEach(bind);
})();
