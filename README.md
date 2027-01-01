# Robot Components Documentation

[![License](https://img.shields.io/github/license/RobotComponents/RobotComponents-Documentation)]()
<a href="https://doi.org/10.5281/zenodo.5773814"><img src="https://zenodo.org/badge/DOI/10.5281/zenodo.5773814.svg" alt="DOI"></a>

This repo contains the content of [robotcomponents.github.io/RobotComponents-Documentation/](https://robotcomponents.github.io/RobotComponents-Documentation/). The documentation page is built with [Jekyll](https://jekyllrb.com/) on the [jekyll-gitbook](https://github.com/sighingnow/jekyll-gitbook) theme.

Pull requests are welcome. If you want to build the site yourself, to test your changes before opening a pull request, then please check out the getting started guide below. 

## Getting started
### Installation

1) Install Ruby 3.x (Ruby+Devkit x64) from [here](https://rubyinstaller.org/downloads/). Jekyll 4 requires Ruby >= 2.7.
2) Install [Bundler](https://bundler.io/) and [Jekyll](https://jekyllrb.com/).
3) Open your cmd and type in:

    ```
    gem install jekyll bundler
    ```

4) Navigate to your project folder and install the dependencies (this also fetches the `jekyll-remote-theme` plugin, which downloads the gitbook theme from GitHub at build time):

    ```
    bundle install
    ```

    On Windows, Ruby's bundled CA certificates may be outdated and the theme download can fail with an SSL certificate error. If that happens, download a current CA bundle (e.g. https://curl.se/ca/cacert.pem) and point Ruby at it:

    ```
    set SSL_CERT_FILE=C:\path\to\cacert.pem
    ```

5) To start the local server and create some special jekyll files when the _config.yml is changed type in:

    ```
    bundle exec jekyll serve
    ```

Now you can open [http://localhost:4000/RobotComponents-Documentation/](http://localhost:4000/RobotComponents-Documentation/) in your browser and test the documentation (the `baseurl` in `_config.yml` is part of the local URL).

### Usage

The site uses the [jekyll-gitbook](https://github.com/sighingnow/jekyll-gitbook) theme (fork: [arjendeetman/jekyll-gitbook](https://github.com/arjendeetman/jekyll-gitbook)) via `remote_theme` in `_config.yml`. Documentation pages live in the `_reference` collection (plus `_info` for credits and license); the sidebar is a nested, collapsible tree built from the folder structure by the local `_includes/toc-date.html` override (collapse behavior in `assets/gitbook/custom-local.css`). See the [jekyll-gitbook documentation](https://sighingnow.github.io/jekyll-gitbook/) for general theme usage.

## Credits
Robot Components is an open-source project that was initiated by the chair of [Experimental and Digital Design and Construction of the University of Kassel](https://www.uni-kassel.de/fb06/institute/architektur/fachgebiete/experimentelles-und-digitales-entwerfen-und-konstruieren/home). The plugin is currently further developed and maintained by [Arjen Deetman](http://www.arjendeetman.nl). All developers and contributors are listed [here](https://github.com/RobotComponents/RobotComponents/blob/master/AUTHORS.md).

## AI assistance

Since the end of 2026, parts of this project are developed, tested, and/or reviewed with assistance of [Mistral AI](https://mistral.ai/).

## License
Copyright (c) 2018-2020 EDEK Uni Kassel\
Copyright (c) 2020-2027 Arjen Deetman

Robot Components is free software; you can redistribute it and/or modify it under the terms of the GNU General Public License version 3.0 as published by the Free Software Foundation. 

Robot Components is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU General Public License for more details.

You should have received a copy of the GNU General Public License along with Robot Components; If not, see <http://www.gnu.org/licenses/>.

@license GPL-3.0 <https://www.gnu.org/licenses/gpl-3.0.html>
