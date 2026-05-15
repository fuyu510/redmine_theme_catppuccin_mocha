var CatppuccinMochaTheme = CatppuccinMochaTheme || {} // eslint-disable-line no-use-before-define

CatppuccinMochaTheme.SidebarToggler = (function () {
  'use strict'

  var instance
  var translations = {
    en: {
      toggler: 'Toggle sidebar'
    },
    ro: {
      toggler: 'Deschide/închide bara laterală'
    },
    fr: {
      toggler: 'Basculer la barre latérale'
    },
    pl: {
      toggler: 'Pokaż/ukryj panel boczny'
    },
    ja: {
      toggler: 'サイドバーの切り替え'
    }
  }

  function SidebarToggler () {
    if (instance) {
      return instance
    }

    instance = this

    this.sidebarVisible = false
    this.sidebarHiding = null
    this.$toggler = null
    this.$header = $('#header')
    this.$main = $('#main')
    this.$sidebar = $('#sidebar')
    this.lang = document.documentElement.lang

    if (typeof translations[this.lang] === 'undefined') {
      this.lang = 'en'
    }

    this._ = translations[this.lang]

    handleSidebar()
  }

  function handleSidebar () {
    if (window.localStorage) {
      instance.sidebarVisible =
        localStorage.getItem('CatppuccinMochaTheme:sidebarVisible') === 'true'
    }

    if (
      instance.$sidebar.length > 0 &&
      instance.$main.hasClass('nosidebar') === false
    ) {
      // Show immediately (no animation) if user had it open
      if (instance.sidebarVisible) {
        instance.$sidebar.addClass('sidebar-shown')
      }

      buildButton()
      bindKeyHandler()

      // Enable transitions AFTER initial state is set
      setTimeout(function enableTransitions () {
        instance.$sidebar.addClass('sidebar-ready')
      }, 50)
    }
  }

  function bindKeyHandler () {
    var body = document.getElementsByTagName('body')[0]

    window.onkeydown = function (event) {
      if (
        body === event.target &&
        event.keyCode === 83 && // "s"
        event.ctrlKey === false &&
        event.altKey === false &&
        event.shiftKey === false
      ) {
        instance.toggleSidebar()
      }
    }
  }

  function buildButton () {
    var togglerClass = 'sidebar-toggler'

    if (instance.sidebarVisible) {
      togglerClass += ' sidebar-shown'
    }

    var togglerHtml = '<a href="javascript:;" class="' +
      togglerClass +
      '" title="' +
      instance._.toggler +
      '"></a>'
    instance.$toggler = $(togglerHtml)

    instance.$header.append(instance.$toggler)
    instance.$toggler.on('click', instance.toggleSidebar)
  }

  SidebarToggler.prototype.toggleSidebar = function () {
    if (instance.sidebarVisible) {
      instance.hideSidebar()
    } else {
      instance.showSidebar()
    }
  }

  SidebarToggler.prototype.hideSidebar = function () {
    this.$sidebar.removeClass('sidebar-shown')
    this.sidebarHiding = setTimeout(function sidebarTimeout () {
      instance.$sidebar.addClass('sidebar-hidden')
    }, 500)

    this.$toggler.removeClass('sidebar-shown')
    this.sidebarVisible = false

    if (window.localStorage) {
      localStorage.removeItem('CatppuccinMochaTheme:sidebarVisible')
    }
  }

  SidebarToggler.prototype.showSidebar = function () {
    clearTimeout(this.sidebarHiding)

    this.$sidebar.removeClass('sidebar-hidden')
    setTimeout(function sidebarTimeout () {
      instance.$sidebar.addClass('sidebar-shown')
    }, 50)

    this.$toggler.addClass('sidebar-shown')
    this.sidebarVisible = true

    if (window.localStorage) {
      localStorage.setItem('CatppuccinMochaTheme:sidebarVisible', 'true')
    }
  }

  return SidebarToggler
}())
